# Mobile Money API Integration Guide

This document explains how to integrate with various mobile money APIs in Ghana.

## Supported Providers

1. **MTN Mobile Money** - Direct API integration
2. **Vodafone Cash** - Direct API integration
3. **AirtelTigo Money** - Direct API integration
4. **Hubtel** - Payment aggregator (supports all providers)

## Setup Instructions

### 1. Environment Variables

Add the following to your `.env` file:

```env
# MTN Mobile Money
MTN_API_BASE_URL=https://sandbox.momodeveloper.mtn.com
MTN_API_KEY=your_mtn_api_key
MTN_API_SECRET=your_mtn_api_secret
MTN_SUBSCRIPTION_KEY=your_mtn_subscription_key
MTN_ENVIRONMENT=sandbox

# Vodafone Cash
VODAFONE_API_BASE_URL=https://api.vodafone.com.gh
VODAFONE_CLIENT_ID=your_vodafone_client_id
VODAFONE_CLIENT_SECRET=your_vodafone_client_secret
VODAFONE_MERCHANT_ID=your_vodafone_merchant_id

# AirtelTigo Money
AIRTELTIGO_API_BASE_URL=https://openapiuat.airtelmoney.com
AIRTELTIGO_CLIENT_ID=your_airteltigo_client_id
AIRTELTIGO_CLIENT_SECRET=your_airteltigo_client_secret
AIRTELTIGO_USERNAME=your_airteltigo_username
AIRTELTIGO_PASSWORD=your_airteltigo_password

# Hubtel (Payment Aggregator)
HUBTEL_API_BASE_URL=https://api.hubtel.com
HUBTEL_CLIENT_ID=your_hubtel_client_id
HUBTEL_CLIENT_SECRET=your_hubtel_client_secret
HUBTEL_MERCHANT_ACCOUNT_NUMBER=your_hubtel_merchant_account_number
HUBTEL_CALLBACK_URL=https://your-domain.com/api/mobile-money/webhook/hubtel

# Use Hubtel as aggregator (true/false)
USE_HUBTEL_AGGREGATOR=false
```

### 2. Getting API Credentials

#### MTN Mobile Money
1. Visit [MTN Developer Portal](https://momodeveloper.mtn.com/)
2. Create an account and register your application
3. Get your API Key, API Secret, and Subscription Key
4. Use sandbox environment for testing

#### Vodafone Cash
1. Visit [Vodafone Developer Portal](https://developer.vodafone.com/)
2. Register your application
3. Get your Client ID, Client Secret, and Merchant ID

#### AirtelTigo Money
1. Visit [AirtelTigo Developer Portal](https://developer.airteltigomoney.com/)
2. Register your application
3. Get your Client ID, Client Secret, Username, and Password

#### Hubtel
1. Visit [Hubtel Developer Portal](https://developers.hubtel.com/)
2. Create a merchant account
3. Get your Client ID, Client Secret, and Merchant Account Number
4. Configure webhook URLs in your Hubtel dashboard

### 3. Using the Services

The mobile money services are automatically used when:
- Linking a mobile money account
- Topping up a virtual card
- Processing payments

The system will automatically route to the appropriate provider based on the user's selected network.

### 4. Hubtel Aggregator Mode

If you set `USE_HUBTEL_AGGREGATOR=true`, all mobile money transactions will go through Hubtel instead of direct provider APIs. This is useful if:
- You want a single integration point
- You need support for multiple providers without separate integrations
- You prefer Hubtel's unified interface

### 5. Webhook Configuration

For Hubtel, configure webhooks in your Hubtel dashboard:
- Primary Callback URL: `https://your-domain.com/api/mobile-money/webhook/hubtel`
- The webhook will automatically update transaction statuses

### 6. Testing

Currently, the services are in mock mode. To enable real API calls:

1. Uncomment the actual API calls in each service file:
   - `backend/services/mtnMobileMoney.js`
   - `backend/services/vodafoneCash.js`
   - `backend/services/airtelTigoMoney.js`
   - `backend/services/hubtel.js`

2. Comment out or remove the mock responses

3. Test with sandbox credentials first

4. Switch to production credentials when ready

## API Endpoints

### Link Mobile Money Account
```
POST /api/mobile-money/link
Body: { network: "MTN MoMo", number: "0244123456" }
```

### Check Payment Status
```
GET /api/mobile-money/payment-status/:referenceId
```

### Hubtel Webhook
```
POST /api/mobile-money/webhook/hubtel
```

## Error Handling

All services return a consistent response format:
```javascript
{
  success: true/false,
  message: "Error or success message",
  reference: "Transaction reference",
  mobileMoneyReference: "Provider reference"
}
```

## Security Notes

1. **Never commit API credentials to version control**
2. **Use environment variables for all sensitive data**
3. **Enable HTTPS in production**
4. **Implement IP whitelisting for webhooks**
5. **Use production credentials only in production environment**
6. **Rotate API keys regularly**

## Support

For API-specific issues, contact:
- MTN: https://momodeveloper.mtn.com/support
- Vodafone: https://developer.vodafone.com/support
- AirtelTigo: https://developer.airteltigomoney.com/support
- Hubtel: https://developers.hubtel.com/support

