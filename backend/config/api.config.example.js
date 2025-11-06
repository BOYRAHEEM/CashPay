/**
 * API Configuration Example
 * 
 * Copy this file to .env and fill in your actual API credentials
 * 
 * For production, ensure all credentials are stored securely
 * and never committed to version control
 */

module.exports = {
  // MTN Mobile Money API Configuration
  // Get credentials from: https://momodeveloper.mtn.com/
  MTN: {
    API_BASE_URL: 'https://sandbox.momodeveloper.mtn.com', // or 'https://momodeveloper.mtn.com' for production
    API_KEY: 'your_mtn_api_key',
    API_SECRET: 'your_mtn_api_secret',
    SUBSCRIPTION_KEY: 'your_mtn_subscription_key',
    ENVIRONMENT: 'sandbox' // 'sandbox' or 'production'
  },

  // Vodafone Cash API Configuration
  // Get credentials from: https://developer.vodafone.com/
  VODAFONE: {
    API_BASE_URL: 'https://api.vodafone.com.gh',
    CLIENT_ID: 'your_vodafone_client_id',
    CLIENT_SECRET: 'your_vodafone_client_secret',
    MERCHANT_ID: 'your_vodafone_merchant_id'
  },

  // AirtelTigo Money API Configuration
  // Get credentials from: https://developer.airteltigomoney.com/
  AIRTELTIGO: {
    API_BASE_URL: 'https://openapiuat.airtelmoney.com', // or production URL
    CLIENT_ID: 'your_airteltigo_client_id',
    CLIENT_SECRET: 'your_airteltigo_client_secret',
    USERNAME: 'your_airteltigo_username',
    PASSWORD: 'your_airteltigo_password'
  },

  // Hubtel API Configuration (Payment Aggregator)
  // Get credentials from: https://developers.hubtel.com/
  HUBTEL: {
    API_BASE_URL: 'https://api.hubtel.com',
    CLIENT_ID: 'your_hubtel_client_id',
    CLIENT_SECRET: 'your_hubtel_client_secret',
    MERCHANT_ACCOUNT_NUMBER: 'your_hubtel_merchant_account_number',
    CALLBACK_URL: 'https://your-domain.com/api/mobile-money/webhook/hubtel',
    SECONDARY_CALLBACK_URL: 'https://your-domain.com/api/mobile-money/webhook/hubtel/secondary'
  },

  // Use Hubtel as aggregator for all mobile money transactions
  // Set to 'true' to use Hubtel, 'false' to use direct provider APIs
  USE_HUBTEL_AGGREGATOR: 'false'
};

