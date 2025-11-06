const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  brand: {
    type: String,
    enum: ['visa', 'mastercard'],
    required: true
  },
  cardNumber: {
    type: String,
    required: true,
    unique: true
  },
  maskedPan: {
    type: String,
    required: true
  },
  cvv: {
    type: String,
    required: true
  },
  expiryMonth: {
    type: String,
    required: true
  },
  expiryYear: {
    type: String,
    required: true
  },
  cardholderName: {
    type: String,
    required: true
  },
  balance: {
    type: Number,
    default: 0,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  status: {
    type: String,
    enum: ['active', 'frozen', 'closed'],
    default: 'active'
  },
  providerCardId: {
    type: String,
    required: true
  },
  last4: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Index for faster queries
cardSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('Card', cardSchema);

