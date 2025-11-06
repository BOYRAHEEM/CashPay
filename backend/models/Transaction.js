const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Card',
    default: null
  },
  type: {
    type: String,
    enum: ['topup', 'payment', 'refund', 'transfer', 'mobile_money_transfer'],
    required: true
  },
  category: {
    type: String,
    enum: ['shopping', 'subscription', 'transfer', 'topup', 'other'],
    default: 'other'
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  description: {
    type: String,
    required: true
  },
  merchant: {
    name: String,
    category: String
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  reference: {
    type: String,
    required: true
  },
  mobileMoneyReference: {
    type: String,
    default: null
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Indexes
transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ cardId: 1, createdAt: -1 });
transactionSchema.index({ reference: 1 }, { unique: true });

module.exports = mongoose.model('Transaction', transactionSchema);

