# CashPay Backend API

Backend API for CashPay - Virtual Card Service for Ghana Mobile Money Users

## Features

- User authentication (JWT)
- Mobile money account linking (MTN, Vodafone, AirtelTigo)
- Virtual card creation (Visa/Mastercard)
- Card management (top-up, freeze, delete)
- Transaction history
- Wallet analytics
- KYC verification

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
- MongoDB connection string
- JWT secret
- Mobile money API keys (if available)

4. Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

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
- `GET /api/transactions` - Get transactions
- `GET /api/transactions/:id` - Get specific transaction

### Wallet
- `GET /api/wallet/balance` - Get wallet balance
- `GET /api/wallet/analytics` - Get spending analytics

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/kyc` - Submit KYC information

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Notes

- Mobile money integration is currently mocked. In production, integrate with actual provider APIs.
- Card generation is simulated. In production, use a card provider API like Stripe, Paystack, etc.
- KYC verification is auto-approved after 2 seconds for demo purposes.

