const axios = require('axios');
const crypto = require('crypto');

/**
 * Hubtel API Service
 * Documentation: https://developers.hubtel.com/
 * Hubtel is a payment aggregator that supports multiple payment methods including mobile money
 */
class HubtelService {
  constructor() {
    this.baseUrl = process.env.HUBTEL_API_BASE_URL || 'https://api.hubtel.com';
    this.clientId = process.env.HUBTEL_CLIENT_ID;
    this.clientSecret = process.env.HUBTEL_CLIENT_SECRET;
    this.merchantAccountNumber = process.env.HUBTEL_MERCHANT_ACCOUNT_NUMBER;
  }

  /**
   * Generate Basic Auth header
   */
  getAuthHeader() {
    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    return `Basic ${auth}`;
  }

  /**
   * Verify mobile money account
   * @param {string} phoneNumber - Phone number
   * @param {string} network - Network provider (MTN, VODAFONE, AIRTELTIGO)
   */
  async verifyAccount(phoneNumber, network) {
    try {
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      
      if (!/^233\d{9}$/.test(formattedNumber)) {
        return { success: false, message: 'Invalid phone number format' };
      }

      // Mock verification - in production, call actual API
      // const response = await axios.post(
      //   `${this.baseUrl}/v1/merchantaccount/merchants/${this.merchantAccountNumber}/receive/mobilemoney`,
      //   {
      //     CustomerName: 'Verification',
      //     CustomerMsisdn: formattedNumber,
      //     CustomerEmail: '',
      //     Channel: network.toUpperCase(),
      //     Amount: 0.01, // Minimal amount for verification
      //     PrimaryCallbackUrl: process.env.HUBTEL_CALLBACK_URL,
      //     Description: 'Account verification',
      //     ClientReference: `VERIFY${Date.now()}`
      //   },
      //   {
      //     headers: {
      //       'Authorization': this.getAuthHeader(),
      //       'Content-Type': 'application/json'
      //     }
      //   }
      // );

      return { success: true, message: 'Account verified' };
    } catch (error) {
      console.error('Hubtel API - Error verifying account:', error.response?.data || error.message);
      return { success: false, message: error.response?.data?.message || 'Verification failed' };
    }
  }

  /**
   * Request payment from mobile money account
   * @param {string} phoneNumber - Phone number
   * @param {number} amount - Amount in GHS
   * @param {string} network - Network provider (MTN, VODAFONE, AIRTELTIGO)
   * @param {string} externalId - External transaction ID
   * @param {string} description - Payment description
   */
  async requestPayment(phoneNumber, amount, network, externalId, description = 'Payment for virtual card') {
    try {
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      const referenceId = this.generateReferenceId();

      const requestBody = {
        CustomerName: 'Customer',
        CustomerMsisdn: formattedNumber,
        CustomerEmail: '',
        Channel: network.toUpperCase(),
        Amount: amount,
        PrimaryCallbackUrl: process.env.HUBTEL_CALLBACK_URL || 'https://your-domain.com/api/hubtel/callback',
        Description: description,
        ClientReference: referenceId,
        SecondaryCallbackUrl: process.env.HUBTEL_SECONDARY_CALLBACK_URL || ''
      };

      // In production, uncomment this:
      // const response = await axios.post(
      //   `${this.baseUrl}/v1/merchantaccount/merchants/${this.merchantAccountNumber}/receive/mobilemoney`,
      //   requestBody,
      //   {
      //     headers: {
      //       'Authorization': this.getAuthHeader(),
      //       'Content-Type': 'application/json'
      //     }
      //   }
      // );

      // For now, simulate success
      return {
        success: true,
        reference: referenceId,
        mobileMoneyReference: `HUB${Date.now()}`,
        status: 'PENDING',
        transactionId: referenceId
      };
    } catch (error) {
      console.error('Hubtel API - Error requesting payment:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Payment request failed'
      };
    }
  }

  /**
   * Check payment status
   * @param {string} transactionId - Transaction ID
   */
  async checkPaymentStatus(transactionId) {
    try {
      // In production, uncomment this:
      // const response = await axios.get(
      //   `${this.baseUrl}/v1/merchantaccount/merchants/${this.merchantAccountNumber}/transactions/${transactionId}`,
      //   {
      //     headers: {
      //       'Authorization': this.getAuthHeader()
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
      console.error('Hubtel API - Error checking payment status:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to check payment status'
      };
    }
  }

  /**
   * Verify webhook signature (for callback verification)
   * @param {object} payload - Webhook payload
   * @param {string} signature - Webhook signature
   */
  verifyWebhookSignature(payload, signature) {
    const payloadString = JSON.stringify(payload);
    const hash = crypto
      .createHmac('sha512', this.clientSecret)
      .update(payloadString)
      .digest('hex');
    
    return hash === signature;
  }

  /**
   * Process webhook callback
   * @param {object} callbackData - Callback data from Hubtel
   */
  processWebhook(callbackData) {
    // Verify signature if provided
    if (callbackData.Signature) {
      const isValid = this.verifyWebhookSignature(
        callbackData,
        callbackData.Signature
      );
      
      if (!isValid) {
        return { success: false, message: 'Invalid signature' };
      }
    }

    return {
      success: true,
      transactionId: callbackData.ResponseCode === '0000' ? callbackData.TransactionId : null,
      status: callbackData.ResponseCode === '0000' ? 'SUCCESSFUL' : 'FAILED',
      amount: callbackData.Amount,
      reference: callbackData.ClientReference,
      message: callbackData.Description
    };
  }

  /**
   * Format phone number to Hubtel format (233XXXXXXXXX)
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
    return `HUB${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
}

module.exports = new HubtelService();

