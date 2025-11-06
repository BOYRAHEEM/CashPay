const express = require('express');
const User = require('../models/User');
const Card = require('../models/Card');
const Transaction = require('../models/Transaction');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/wallet/balance
// @desc    Get wallet balance and summary
// @access  Private
router.get('/balance', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const cards = await Card.find({ userId: req.user._id, status: 'active' });
    
    const totalCardBalance = cards.reduce((sum, card) => sum + card.balance, 0);
    const totalBalance = user.walletBalance + totalCardBalance;

    res.json({
      success: true,
      balance: {
        wallet: user.walletBalance,
        cards: totalCardBalance,
        total: totalBalance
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

// @route   GET /api/wallet/analytics
// @desc    Get spending analytics
// @access  Private
router.get('/analytics', protect, async (req, res) => {
  try {
    const { period = 'week' } = req.query;
    const now = new Date();
    let startDate;

    switch (period) {
      case 'day':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(now.setDate(now.getDate() - 7));
    }

    const transactions = await Transaction.find({
      userId: req.user._id,
      type: { $in: ['payment', 'transfer'] },
      status: 'completed',
      createdAt: { $gte: startDate }
    });

    const totalSpendings = transactions.reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
    
    // Group by category
    const byCategory = transactions.reduce((acc, tx) => {
      const cat = tx.category || 'other';
      acc[cat] = (acc[cat] || 0) + Math.abs(tx.amount);
      return acc;
    }, {});

    // Daily spending for chart
    const dailySpending = {};
    transactions.forEach(tx => {
      const date = tx.createdAt.toISOString().split('T')[0];
      dailySpending[date] = (dailySpending[date] || 0) + Math.abs(tx.amount);
    });

    res.json({
      success: true,
      analytics: {
        totalSpendings,
        period,
        byCategory,
        dailySpending: Object.values(dailySpending),
        transactionCount: transactions.length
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

