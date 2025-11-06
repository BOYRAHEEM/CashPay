const mtnService = require('./mtnMobileMoney');
const vodafoneService = require('./vodafoneCash');
const airtelTigoService = require('./airtelTigoMoney');
const hubtelService = require('./hubtel');

/**
 * Unified Mobile Money Service
 * Routes requests to the appropriate provider based on network
 */
class MobileMoneyService {
  /**
   * Get service instance based on network
   * @param {string} network - Network name (MTN MoMo, Vodafone Cash, AirtelTigo Money)
   * @param {boolean} useHubtel - Whether to use Hubtel as aggregator (default: false)
   */
  getService(network, useHubtel = false) {
    if (useHubtel) {
      return hubtelService;
    }

    const networkUpper = network.toUpperCase();
    
    if (networkUpper.includes('MTN')) {
      return mtnService;
    } else if (networkUpper.includes('VODAFONE')) {
      return vodafoneService;
    } else if (networkUpper.includes('AIRTELTIGO') || networkUpper.includes('AIRTEL')) {
      return airtelTigoService;
    } else {
      // Default to Hubtel if network not recognized
      return hubtelService;
    }
  }

  /**
   * Verify mobile money account
   * @param {string} network - Network name
   * @param {string} phoneNumber - Phone number
   * @param {boolean} useHubtel - Use Hubtel aggregator
   */
  async verifyAccount(network, phoneNumber, useHubtel = false) {
    try {
      const service = this.getService(network, useHubtel);
      
      if (useHubtel) {
        return await service.verifyAccount(phoneNumber, network);
      }
      
      return await service.verifyAccount(phoneNumber);
    } catch (error) {
      console.error('Mobile Money Service - Error verifying account:', error);
      return {
        success: false,
        message: error.message || 'Account verification failed'
      };
    }
  }

  /**
   * Request payment from mobile money account
   * @param {string} network - Network name
   * @param {string} phoneNumber - Phone number
   * @param {number} amount - Amount in GHS
   * @param {string} externalId - External transaction ID
   * @param {string} description - Payment description
   * @param {boolean} useHubtel - Use Hubtel aggregator
   */
  async requestPayment(network, phoneNumber, amount, externalId, description = 'Payment for virtual card', useHubtel = false) {
    try {
      const service = this.getService(network, useHubtel);
      
      if (useHubtel) {
        return await service.requestPayment(phoneNumber, amount, network, externalId, description);
      }
      
      return await service.requestPayment(phoneNumber, amount, externalId, description);
    } catch (error) {
      console.error('Mobile Money Service - Error requesting payment:', error);
      return {
        success: false,
        message: error.message || 'Payment request failed'
      };
    }
  }

  /**
   * Check payment status
   * @param {string} network - Network name
   * @param {string} referenceId - Transaction reference ID
   * @param {boolean} useHubtel - Use Hubtel aggregator
   */
  async checkPaymentStatus(network, referenceId, useHubtel = false) {
    try {
      const service = this.getService(network, useHubtel);
      return await service.checkPaymentStatus(referenceId);
    } catch (error) {
      console.error('Mobile Money Service - Error checking payment status:', error);
      return {
        success: false,
        message: error.message || 'Failed to check payment status'
      };
    }
  }

  /**
   * Process Hubtel webhook callback
   * @param {object} callbackData - Callback data from Hubtel
   */
  processHubtelWebhook(callbackData) {
    return hubtelService.processWebhook(callbackData);
  }
}

module.exports = new MobileMoneyService();

