# CashPay - Complete Setup Guide

## Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `MONGODB_URI` - Your MongoDB connection string (default: `mongodb://localhost:27017/cashpay`)
- `JWT_SECRET` - A secure random string for JWT tokens
- `PORT` - Backend server port (default: 5000)

4. **Start MongoDB:**
Make sure MongoDB is running on your system. If not installed:
- Download from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

5. **Start the backend server:**
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. **Install dependencies (if not already done):**
```bash
npm install
```

2. **Configure API URL:**
Edit `src/services/api.ts` and update `API_BASE_URL`:
- Development: `http://localhost:5000/api` (or your local IP for physical device)
- Production: Your production API URL

For physical device testing, use your computer's IP address:
```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.XXX:5000/api'  // Replace XXX with your IP
  : 'https://your-production-api.com/api';
```

3. **Start the Expo app:**
```bash
npm start
```

## Features Implemented

### Backend
- ✅ User authentication (JWT)
- ✅ User registration and login
- ✅ Mobile money account linking
- ✅ Virtual card creation (Visa/Mastercard)
- ✅ Card management (top-up, freeze, delete)
- ✅ Transaction history
- ✅ Wallet analytics
- ✅ KYC submission
- ✅ User profile management

### Frontend
- ✅ Authentication flow
- ✅ Mobile money linking
- ✅ Virtual card creation with brand selection
- ✅ Card management UI
- ✅ Transaction history
- ✅ Wallet analytics dashboard
- ✅ Profile management
- ✅ Token persistence with AsyncStorage

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Mobile Money
- `POST /api/mobile-money/link` - Link mobile money account
- `GET /api/mobile-money/status` - Get mobile money status
- `POST /api/mobile-money/transfer` - Transfer from mobile money

### Cards
- `POST /api/cards/create` - Create virtual card
- `GET /api/cards` - Get user's cards
- `GET /api/cards/:id` - Get specific card
- `POST /api/cards/:id/topup` - Top up card
- `PATCH /api/cards/:id/freeze` - Freeze/unfreeze card
- `DELETE /api/cards/:id` - Close card

### Transactions
- `GET /api/transactions` - Get transactions (with pagination)
- `GET /api/transactions/:id` - Get specific transaction

### Wallet
- `GET /api/wallet/balance` - Get wallet balance
- `GET /api/wallet/analytics` - Get spending analytics

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/kyc` - Submit KYC information

## Testing

1. **Register a new user:**
   - Open the app
   - Click "Sign Up"
   - Fill in the form
   - Submit

2. **Link Mobile Money:**
   - Go to Dashboard
   - Click "Link MoMo"
   - Select network (MTN, Vodafone, AirtelTigo)
   - Enter phone number (format: 0XXXXXXXXX)

3. **Create Virtual Card:**
   - Go to Cards tab
   - Select Visa or Mastercard
   - Click "Create Card"

4. **Top Up Card:**
   - Go to Cards tab
   - Click "Top Up from Mobile Money"
   - Enter amount

## Notes

- Mobile money integration is currently mocked. In production, integrate with actual provider APIs (MTN, Vodafone, AirtelTigo).
- Card generation is simulated. In production, use a card provider API like Stripe, Paystack, or similar.
- KYC verification is auto-approved after 2 seconds for demo purposes.
- All API endpoints require authentication except `/api/auth/register` and `/api/auth/login`.

## Production Deployment

### Backend
1. Set `NODE_ENV=production` in `.env`
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Set a strong `JWT_SECRET`
4. Deploy to a service like Heroku, AWS, or DigitalOcean
5. Configure CORS to allow your frontend domain

### Frontend
1. Update `API_BASE_URL` in `src/services/api.ts` to production URL
2. Build the app:
   ```bash
   expo build:android
   expo build:ios
   ```
3. Or use EAS Build:
   ```bash
   eas build --platform android
   eas build --platform ios
   ```

## Troubleshooting

- **Backend won't start:** Check MongoDB is running and connection string is correct
- **API calls fail:** Verify API_BASE_URL is correct and backend is running
- **CORS errors:** Make sure backend CORS is configured to allow your frontend origin
- **Token issues:** Clear app data and re-login

