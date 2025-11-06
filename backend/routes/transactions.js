const express = require('express');
const Transaction = require('../models/Transaction');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/transactions
// @desc    Get user's transactions
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20, type, status } = req.query;
    const skip = (page - 1) * limit;

    const query = { userId: req.user._id };
    if (type) query.type = type;
    if (status) query.status = status;

    const transactions = await Transaction.find(query)
      .populate('cardId', 'brand maskedPan last4')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Transaction.countDocuments(query);

    res.json({
      success: true,
      transactions: transactions.map(tx => ({
        id: tx._id,
        type: tx.type,
        category: tx.category,
        amount: tx.amount,
        currency: tx.currency,
        description: tx.description,
        merchant: tx.merchant,
        status: tx.status,
        reference: tx.reference,
        card: tx.cardId ? {
          brand: tx.cardId.brand,
          maskedPan: tx.cardId.maskedPan,
          last4: tx.cardId.last4
        } : null,
        createdAt: tx.createdAt
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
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

// @route   GET /api/transactions/:id
// @desc    Get a specific transaction
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).populate('cardId', 'brand maskedPan last4');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      transaction: {
        id: transaction._id,
        type: transaction.type,
        category: transaction.category,
        amount: transaction.amount,
        currency: transaction.currency,
        description: transaction.description,
        merchant: transaction.merchant,
        status: transaction.status,
        reference: transaction.reference,
        mobileMoneyReference: transaction.mobileMoneyReference,
        card: transaction.cardId ? {
          brand: transaction.cardId.brand,
          maskedPan: transaction.cardId.maskedPan,
          last4: transaction.cardId.last4
        } : null,
        metadata: transaction.metadata,
        createdAt: transaction.createdAt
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

module.exports = router;

