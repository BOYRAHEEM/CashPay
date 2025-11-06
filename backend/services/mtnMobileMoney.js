const axios = require('axios');

/**
 * MTN Mobile Money API Service
 * Documentation: https://momodeveloper.mtn.com/
 */
class MTNMobileMoneyService {
  constructor() {
    this.baseUrl = process.env.MTN_API_BASE_URL || 'https://sandbox.momodeveloper.mtn.com';
    this.apiKey = process.env.MTN_API_KEY;
    this.apiSecret = process.env.MTN_API_SECRET;
    this.subscriptionKey = process.env.MTN_SUBSCRIPTION_KEY;
    this.environment = process.env.MTN_ENVIRONMENT || 'sandbox'; // sandbox or production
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

      const auth = Buffer.from(`${this.apiKey}:${this.apiSecret}`).toString('base64');
      
      const response = await axios.post(
        `${this.baseUrl}/collection/token/`,
        {},
        {
          headers: {
            'Authorization': `Basic ${auth}`,
            'Ocp-Apim-Subscription-Key': this.subscriptionKey,
            'Content-Type': 'application/json'
          }
        }
      );

      this.accessToken = response.data.access_token;
      // Token expires in 3600 seconds (1 hour), set expiry to 50 minutes for safety
      this.tokenExpiry = Date.now() + (response.data.expires_in - 600) * 1000;

      return this.accessToken;
    } catch (error) {
      console.error('MTN API - Error getting access token:', error.response?.data || error.message);
      throw new Error('Failed to authenticate with MTN Mobile Money API');
    }
  }

  /**
   * Verify mobile money account
   * @param {string} phoneNumber - Phone number in format 233XXXXXXXXX
   */
  async verifyAccount(phoneNumber) {
    try {
      // Format phone number (remove leading 0, add country code)
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      
      // In production, you would call MTN's account verification endpoint
      // For now, we'll validate the format
      if (!/^233\d{9}$/.test(formattedNumber)) {
        return { success: false, message: 'Invalid phone number format' };
      }

      // Mock verification - in production, call actual API
      // const token = await this.getAccessToken();
      // const response = await axios.get(
      //   `${this.baseUrl}/collection/v1_0/accountholder/msisdn/${formattedNumber}/active`,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Ocp-Apim-Subscription-Key': this.subscriptionKey
      //     }
      //   }
      // );

      return { success: true, message: 'Account verified' };
    } catch (error) {
      console.error('MTN API - Error verifying account:', error.response?.data || error.message);
      return { success: false, message: error.response?.data?.message || 'Verification failed' };
    }
  }

  /**
   * Request payment from mobile money account
   * @param {string} phoneNumber - Phone number
   * @param {number} amount - Amount in GHS
   * @param {string} externalId - External transaction ID
   * @param {string} payeeNote - Payment note
   */
  async requestPayment(phoneNumber, amount, externalId, payeeNote = 'Payment for virtual card') {
    try {
      const token = await this.getAccessToken();
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      const referenceId = this.generateReferenceId();

      const requestBody = {
        amount: amount.toString(),
        currency: 'GHS',
        externalId: externalId,
        payer: {
          partyIdType: 'MSISDN',
          partyId: formattedNumber
        },
        payerMessage: payeeNote,
        payeeNote: payeeNote
      };

      // In production, uncomment this:
      // const response = await axios.post(
      //   `${this.baseUrl}/collection/v1_0/requesttopay`,
      //   requestBody,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Ocp-Apim-Subscription-Key': this.subscriptionKey,
      //       'X-Target-Environment': this.environment,
      //       'X-Reference-Id': referenceId,
      //       'Content-Type': 'application/json'
      //     }
      //   }
      // );

      // For now, simulate success
      return {
        success: true,
        reference: referenceId,
        mobileMoneyReference: `MTN${Date.now()}`,
        status: 'PENDING'
      };
    } catch (error) {
      console.error('MTN API - Error requesting payment:', error.response?.data || error.message);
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
      //   `${this.baseUrl}/collection/v1_0/requesttopay/${referenceId}`,
      //   {
      //     headers: {
      //       'Authorization': `Bearer ${token}`,
      //       'Ocp-Apim-Subscription-Key': this.subscriptionKey,
      //       'X-Target-Environment': this.environment
      //     }
      //   }
      // );

      // return {
      //   success: true,
      //   status: response.data.status,
      //   amount: response.data.amount,
      //   currency: response.data.currency
      // };

      // Mock response
      return {
        success: true,
        status: 'SUCCESSFUL',
        amount: '0',
        currency: 'GHS'
      };
    } catch (error) {
      console.error('MTN API - Error checking payment status:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to check payment status'
      };
    }
  }

  /**
   * Format phone number to MTN format (233XXXXXXXXX)
   */
  formatPhoneNumber(phoneNumber) {
    // Remove spaces, dashes, and other characters
    let cleaned = phoneNumber.replace(/[\s\-\(\)]/g, '');
    
    // If starts with 0, replace with 233
    if (cleaned.startsWith('0')) {
      cleaned = '233' + cleaned.substring(1);
    }
    
    // If doesn't start with 233, add it
    if (!cleaned.startsWith('233')) {
      cleaned = '233' + cleaned;
    }
    
    return cleaned;
  }

  /**
   * Generate unique reference ID
   */
  generateReferenceId() {
    return `MTN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
}

module.exports = new MTNMobileMoneyService();

