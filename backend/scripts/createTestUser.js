const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cashpay';

async function createTestUser() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Test user credentials
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@cashpay.com',
      phone: '0241234567',
      password: 'test123456', // Will be hashed
      kycVerified: true,
      walletBalance: 1000.00
    };

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [
        { email: testUser.email },
        { phone: testUser.phone }
      ]
    });

    if (existingUser) {
      console.log('Test user already exists!');
      console.log('Email:', testUser.email);
      console.log('Password:', 'test123456');
      console.log('\nUpdating password...');
      
      // Update password
      existingUser.password = await bcrypt.hash(testUser.password, 12);
      existingUser.walletBalance = testUser.walletBalance;
      existingUser.kycVerified = testUser.kycVerified;
      await existingUser.save();
      
      console.log('Test user password updated!');
    } else {
      // Create new user
      const user = await User.create(testUser);
      console.log('Test user created successfully!');
    }

    console.log('\n=== Test User Credentials ===');
    console.log('Email:', testUser.email);
    console.log('Password:', testUser.password);
    console.log('Phone:', testUser.phone);
    console.log('Wallet Balance: $' + testUser.walletBalance);
    console.log('============================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error creating test user:', error);
    process.exit(1);
  }
}

createTestUser();

