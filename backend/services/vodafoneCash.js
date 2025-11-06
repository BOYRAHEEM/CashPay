const axios = require('axios');
const crypto = require('crypto');

/**
 * Vodafone Cash API Service
 * Documentation: https://developer.vodafone.com/
 */
class VodafoneCashService {
  constructor() {
    this.baseUrl = process.env.VODAFONE_API_BASE_URL || 'https://api.vodafone.com.gh';
    this.clientId = process.env.VODAFONE_CLIENT_ID;
    this.clientSecret = process.env.VODAFONE_CLIENT_SECRET;
    this.merchantId = process.env.VODAFONE_MERCHANT_ID;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get OAuth access token
   */
  async getAccessToken() {
    try {
      // Check if token is still valid
      if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
        return this.accessToken;
      }

      const response = await axios.post(
        `${this.baseUrl}/oauth/token`,
        {
          grant_type: 'client_credentials',
          client_id: this.clientId,
          client_secret: this.clientSecret
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in - 600) * 1000;

      return this.accessToken;
    } catch (error) {
      console.error('Vodafone API - Error getting access token:', error.response?.data || error.message);
      throw new Error('Failed to authenticate with Vodafone Cash API');
    }
  }

  /**
   * Verify mobile money account
   * @param {string} phoneNumber - Phone number
   */
  async verifyAccount(phoneNumber) {
    try {
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      
      if (!/^233\d{9}$/.test(formattedNumber)) {
        return { success: false, message: 'Invalid phone number format' };
      }

      // Mock verification - in production, call actual API
      // const token = await this.getAccessToken();
      // const response = await axios.get(
      //   `${this.baseUrl}/v1/account/verify/${formattedNumber}`,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Merchant-Id': this.merchantId
      //     }
      //   }
      // );

      return { success: true, message: 'Account verified' };
    } catch (error) {
      console.error('Vodafone API - Error verifying account:', error.response?.data || error.message);
      return { success: false, message: error.response?.data?.message || 'Verification failed' };
    }
  }

  /**
   * Request payment from mobile money account
   * @param {string} phoneNumber - Phone number
   * @param {number} amount - Amount in GHS
   * @param {string} externalId - External transaction ID
   * @param {string} description - Payment description
   */
  async requestPayment(phoneNumber, amount, externalId, description = 'Payment for virtual card') {
    try {
      const token = await this.getAccessToken();
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      const referenceId = this.generateReferenceId();

      const requestBody = {
        merchantId: this.merchantId,
        amount: amount,
        currency: 'GHS',
        phoneNumber: formattedNumber,
        description: description,
        externalTransactionId: externalId,
        reference: referenceId
      };

      // In production, uncomment this:
      // const response = await axios.post(
      //   `${this.baseUrl}/v1/payment/request`,
      //   requestBody,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Content-Type': 'application/json'
      //     }
      //   }
      // );

      // For now, simulate success
      return {
        success: true,
        reference: referenceId,
        mobileMoneyReference: `VOD${Date.now()}`,
        status: 'PENDING'
      };
    } catch (error) {
      console.error('Vodafone API - Error requesting payment:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Payment request failed'
      };
    }
  }

  /**
   * Check payment status
   * @param {string} referenceId - Transaction reference ID
   */
  async checkPaymentStatus(referenceId) {
    try {
      const token = await this.getAccessToken();

      // In production, uncomment this:
      // const response = await axios.get(
      //   `${this.baseUrl}/v1/payment/status/${referenceId}`,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Merchant-Id': this.merchantId
      //     }
      //   }
      // );

      // Mock response
      return {
        success: true,
        status: 'SUCCESSFUL',
        amount: '0',
        currency: 'GHS'
      };
    } catch (error) {
      console.error('Vodafone API - Error checking payment status:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to check payment status'
      };
    }
  }

  /**
   * Format phone number to Vodafone format (233XXXXXXXXX)
   */
  formatPhoneNumber(phoneNumber) {
    let cleaned = phoneNumber.replace(/[\s\-\(\)]/g, '');
    
    if (cleaned.startsWith('0')) {
      cleaned = '233' + cleaned.substring(1);
    }
    
    if (!cleaned.startsWith('233')) {
      cleaned = '233' + cleaned;
    }
    
    return cleaned;
  }

  /**
   * Generate unique reference ID
   */
  generateReferenceId() {
    return `VOD${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
}

module.exports = new VodafoneCashService();

