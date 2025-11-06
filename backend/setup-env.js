const fs = require('fs');
const path = require('path');

const envContent = `PORT=5000
MONGODB_URI=mongodb://localhost:27017/cashpay
JWT_SECRET=cashpay_super_secret_jwt_key_2024_change_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development

# Mobile Money API Keys (for integration with MTN, Vodafone, AirtelTigo)
MTN_API_KEY=your_mtn_api_key
VODAFONE_API_KEY=your_vodafone_api_key
AIRTELTIGO_API_KEY=your_airteltigo_api_key

# Card Provider API (for virtual card generation)
CARD_PROVIDER_API_KEY=your_card_provider_api_key
CARD_PROVIDER_URL=https://api.cardprovider.com
`;

const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
  console.log('.env file already exists. Skipping creation.');
  console.log('If you need to reset it, delete .env and run this script again.');
} else {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📝 JWT_SECRET has been set.');
  console.log('\n⚠️  IMPORTANT: Change JWT_SECRET in production!');
}

