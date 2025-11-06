const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const mobileMoneyService = require('../services/mobileMoneyService');

const router = express.Router();

// @route   POST /api/mobile-money/link
// @desc    Link mobile money account
// @access  Private
router.post('/link', protect, [
  body('network').isIn(['MTN MoMo', 'Vodafone Cash', 'AirtelTigo Money']).withMessage('Invalid network'),
  body('number').trim().notEmpty().withMessage('Phone number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { network, number } = req.body;
    const userId = req.user._id;

    // Use Hubtel as aggregator if enabled, otherwise use direct provider APIs
    const useHubtel = process.env.USE_HUBTEL_AGGREGATOR === 'true';

    // Verify mobile money account using the appropriate service
    const verificationResult = await mobileMoneyService.verifyAccount(network, number, useHubtel);

    if (!verificationResult.success) {
      return res.status(400).json({
        success: false,
        message: verificationResult.message || 'Could not verify mobile money account. Please check your details.'
      });
    }

    // Update user's mobile money account
    const user = await User.findByIdAndUpdate(
      userId,
      {
        'mobileMoneyAccount.network': network,
        'mobileMoneyAccount.number': number,
        'mobileMoneyAccount.linkedAt': new Date(),
        'mobileMoneyAccount.verified': true
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Mobile money account linked successfully',
      mobileMoneyAccount: user.mobileMoneyAccount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/mobile-money/status
// @desc    Get mobile money account status
// @access  Private
router.get('/status', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      hasLinkedAccount: !!user.mobileMoneyAccount.network,
      mobileMoneyAccount: user.mobileMoneyAccount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/mobile-money/transfer
// @desc    Transfer from mobile money to card
// @access  Private
router.post('/transfer', protect, [
  body('amount').isFloat({ min: 1 }).withMessage('Amount must be at least 1'),
  body('cardId').notEmpty().withMessage('Card ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount, cardId } = req.body;
    const userId = req.user._id;

    const user = await User.findById(userId);
    
    if (!user.mobileMoneyAccount.network) {
      return res.status(400).json({
        success: false,
        message: 'Please link your mobile money account first'
      });
    }

    // Use Hubtel as aggregator if enabled, otherwise use direct provider APIs
    const useHubtel = process.env.USE_HUBTEL_AGGREGATOR === 'true';
    const externalId = `TOPUP_${userId}_${Date.now()}`;

    // Initiate mobile money transfer using the appropriate service
    const transferResult = await mobileMoneyService.requestPayment(
      user.mobileMoneyAccount.network,
      user.mobileMoneyAccount.number,
      amount,
      externalId,
      `Top up virtual card - ${amount} GHS`,
      useHubtel
    );

    if (!transferResult.success) {
      return res.status(400).json({
        success: false,
        message: transferResult.message || 'Transfer failed'
      });
    }

    // Create transaction record
    const transaction = await Transaction.create({
      userId,
      cardId,
      type: 'topup',
      category: 'topup',
      amount,
      currency: 'USD',
      description: `Top up from ${user.mobileMoneyAccount.network}`,
      status: 'completed',
      reference: transferResult.reference,
      mobileMoneyReference: transferResult.mobileMoneyReference
    });

    // Update card balance (this will be handled in card routes)
    // For now, we'll return success

    res.json({
      success: true,
      message: 'Transfer completed successfully',
      transaction: {
        id: transaction._id,
        amount: transaction.amount,
        reference: transaction.reference,
        status: transaction.status
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/mobile-money/webhook/hubtel
// @desc    Hubtel webhook callback endpoint
// @access  Public (but should be secured with IP whitelist in production)
router.post('/webhook/hubtel', async (req, res) => {
  try {
    const callbackData = req.body;
    
    // Process webhook
    const result = mobileMoneyService.processHubtelWebhook(callbackData);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }

    // Update transaction status based on webhook
    if (result.transactionId) {
      const transaction = await Transaction.findOne({ reference: result.reference });
      
      if (transaction) {
        transaction.status = result.status === 'SUCCESSFUL' ? 'completed' : 'failed';
        transaction.mobileMoneyReference = result.transactionId;
        await transaction.save();

        // If successful, update card balance
        if (result.status === 'SUCCESSFUL' && transaction.cardId) {
          const Card = require('../models/Card');
          const card = await Card.findById(transaction.cardId);
          if (card) {
            card.balance += transaction.amount;
            await card.save();
          }
        }
      }
    }

    // Always return 200 to acknowledge receipt
    res.status(200).json({ success: true, message: 'Webhook processed' });
  } catch (error) {
    console.error('Webhook processing error:', error);
    // Still return 200 to prevent retries
    res.status(200).json({ success: false, message: error.message });
  }
});

// @route   GET /api/mobile-money/payment-status/:referenceId
// @desc    Check payment status
// @access  Private
router.get('/payment-status/:referenceId', protect, async (req, res) => {
  try {
    const { referenceId } = req.params;
    const user = await User.findById(req.user._id);
    
    if (!user.mobileMoneyAccount.network) {
      return res.status(400).json({
        success: false,
        message: 'No linked mobile money account'
      });
    }

    const useHubtel = process.env.USE_HUBTEL_AGGREGATOR === 'true';
    const statusResult = await mobileMoneyService.checkPaymentStatus(
      user.mobileMoneyAccount.network,
      referenceId,
      useHubtel
    );

    res.json({
      success: statusResult.success,
      status: statusResult.status,
      amount: statusResult.amount,
      currency: statusResult.currency,
      message: statusResult.message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;

