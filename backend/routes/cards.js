const express = require('express');
const { body, validationResult } = require('express-validator');
const Card = require('../models/Card');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/cards/create
// @desc    Create a new virtual card
// @access  Private
router.post('/create', protect, [
  body('brand').isIn(['visa', 'mastercard']).withMessage('Invalid card brand')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { brand } = req.body;
    const userId = req.user._id;

    // Check if user has linked mobile money
    const user = await User.findById(userId);
    if (!user.mobileMoneyAccount.network) {
      return res.status(400).json({
        success: false,
        message: 'Please link your mobile money account first'
      });
    }

    // Check if user already has an active card
    const existingCard = await Card.findOne({ userId, status: 'active' });
    if (existingCard) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active card. Please close it first to create a new one.'
      });
    }

    // Generate card details (in production, this would call a card provider API)
    const cardDetails = await generateVirtualCard(brand, user);

    // Create card in database
    const card = await Card.create({
      userId,
      brand,
      cardNumber: cardDetails.cardNumber,
      maskedPan: cardDetails.maskedPan,
      cvv: cardDetails.cvv,
      expiryMonth: cardDetails.expiryMonth,
      expiryYear: cardDetails.expiryYear,
      cardholderName: `${user.firstName} ${user.lastName}`,
      balance: 0,
      providerCardId: cardDetails.providerCardId,
      last4: cardDetails.last4
    });

    res.status(201).json({
      success: true,
      message: 'Virtual card created successfully',
      card: {
        id: card._id,
        brand: card.brand,
        maskedPan: card.maskedPan,
        expiryMonth: card.expiryMonth,
        expiryYear: card.expiryYear,
        cardholderName: card.cardholderName,
        balance: card.balance,
        status: card.status,
        last4: card.last4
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

// @route   GET /api/cards
// @desc    Get user's cards
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const cards = await Card.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      cards: cards.map(card => ({
        id: card._id,
        brand: card.brand,
        maskedPan: card.maskedPan,
        expiryMonth: card.expiryMonth,
        expiryYear: card.expiryYear,
        cardholderName: card.cardholderName,
        balance: card.balance,
        status: card.status,
        last4: card.last4,
        createdAt: card.createdAt
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/cards/:id
// @desc    Get a specific card
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    res.json({
      success: true,
      card: {
        id: card._id,
        brand: card.brand,
        maskedPan: card.maskedPan,
        expiryMonth: card.expiryMonth,
        expiryYear: card.expiryYear,
        cardholderName: card.cardholderName,
        balance: card.balance,
        status: card.status,
        last4: card.last4,
        createdAt: card.createdAt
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

// @route   POST /api/cards/:id/topup
// @desc    Top up card from mobile money
// @access  Private
router.post('/:id/topup', protect, [
  body('amount').isFloat({ min: 1 }).withMessage('Amount must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { amount } = req.body;
    const cardId = req.params.id;
    const userId = req.user._id;

    const card = await Card.findOne({ _id: cardId, userId });
    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    if (card.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Card is not active'
      });
    }

    const user = await User.findById(userId);
    if (!user.mobileMoneyAccount.network) {
      return res.status(400).json({
        success: false,
        message: 'Please link your mobile money account first'
      });
    }

    // Use Hubtel as aggregator if enabled, otherwise use direct provider APIs
    const mobileMoneyService = require('../services/mobileMoneyService');
    const useHubtel = process.env.USE_HUBTEL_AGGREGATOR === 'true';
    const externalId = `TOPUP_${userId}_${cardId}_${Date.now()}`;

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

    // Update card balance
    card.balance += amount;
    await card.save();

    // Create transaction
    const transaction = await Transaction.create({
      userId,
      cardId: card._id,
      type: 'topup',
      category: 'topup',
      amount,
      currency: 'USD',
      description: `Top up from ${user.mobileMoneyAccount.network}`,
      status: 'completed',
      reference: transferResult.reference,
      mobileMoneyReference: transferResult.mobileMoneyReference
    });

    res.json({
      success: true,
      message: 'Card topped up successfully',
      card: {
        id: card._id,
        balance: card.balance
      },
      transaction: {
        id: transaction._id,
        amount: transaction.amount,
        reference: transaction.reference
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

// @route   PATCH /api/cards/:id/freeze
// @desc    Freeze or unfreeze card
// @access  Private
router.patch('/:id/freeze', protect, async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    card.status = card.status === 'frozen' ? 'active' : 'frozen';
    await card.save();

    res.json({
      success: true,
      message: `Card ${card.status === 'frozen' ? 'frozen' : 'unfrozen'} successfully`,
      card: {
        id: card._id,
        status: card.status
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

// @route   DELETE /api/cards/:id
// @desc    Delete/Close card
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    // Close the card (don't delete for record keeping)
    card.status = 'closed';
    await card.save();

    res.json({
      success: true,
      message: 'Card closed successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// Helper function to generate virtual card (mock)
async function generateVirtualCard(brand, user) {
  // In production, this would call a card provider API like Stripe, Paystack, etc.
  const cardNumber = generateCardNumber(brand);
  const cvv = Math.floor(100 + Math.random() * 900).toString();
  const expiryDate = new Date();
  expiryDate.setFullYear(expiryDate.getFullYear() + 3);
  
  return {
    cardNumber,
    maskedPan: `**** **** **** ${cardNumber.slice(-4)}`,
    cvv,
    expiryMonth: String(expiryDate.getMonth() + 1).padStart(2, '0'),
    expiryYear: String(expiryDate.getFullYear()).slice(-2),
    providerCardId: `CARD${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    last4: cardNumber.slice(-4)
  };
}

function generateCardNumber(brand) {
  // Generate a valid card number based on brand
  // Visa starts with 4, Mastercard starts with 5
  const prefix = brand === 'visa' ? '4' : '5';
  let number = prefix;
  
  // Generate 15 more digits
  for (let i = 0; i < 15; i++) {
    number += Math.floor(Math.random() * 10);
  }
  
  return number;
}

// Mobile money transfer now handled by mobileMoneyService
// See: backend/services/mobileMoneyService.js

module.exports = router;

