const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   PUT /api/users/kyc
// @desc    Submit KYC information
// @access  Private
router.put('/kyc', protect, [
  body('idType').notEmpty().withMessage('ID type is required'),
  body('idNumber').notEmpty().withMessage('ID number is required'),
  body('dateOfBirth').isISO8601().withMessage('Valid date of birth is required'),
  body('address').notEmpty().withMessage('Address is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { idType, idNumber, dateOfBirth, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        'kycData.idType': idType,
        'kycData.idNumber': idNumber,
        'kycData.dateOfBirth': dateOfBirth,
        'kycData.address': address,
        'kycData.submittedAt': new Date()
      },
      { new: true }
    );

    // In production, this would trigger KYC verification process
    // For now, we'll auto-approve after a delay (simulated)
    setTimeout(async () => {
      await User.findByIdAndUpdate(req.user._id, { kycVerified: true });
    }, 2000);

    res.json({
      success: true,
      message: 'KYC information submitted successfully. Verification in progress.',
      kycData: user.kycData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        kycVerified: user.kycVerified,
        kycData: user.kycData,
        mobileMoneyAccount: user.mobileMoneyAccount,
        walletBalance: user.walletBalance,
        createdAt: user.createdAt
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

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, [
  body('firstName').optional().trim().notEmpty(),
  body('lastName').optional().trim().notEmpty(),
  body('email').optional().isEmail(),
  body('phone').optional().trim().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const updates = {};
    if (req.body.firstName) updates.firstName = req.body.firstName;
    if (req.body.lastName) updates.lastName = req.body.lastName;
    if (req.body.email) updates.email = req.body.email;
    if (req.body.phone) updates.phone = req.body.phone;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone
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

