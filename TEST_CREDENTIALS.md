# Test User Credentials

## Default Test Account

**Email:** `test@cashpay.com`  
**Password:** `test123456`  
**Phone:** `0241234567`  
**Wallet Balance:** $1000.00  
**KYC Status:** Verified ✅

## How to Create/Update Test User

Run this command from the backend directory:

```bash
cd backend
npm run create-test-user
```

Or directly:

```bash
node backend/scripts/createTestUser.js
```

## Additional Test Users

You can modify `backend/scripts/createTestUser.js` to create additional test users with different credentials.

## Notes

- The test user is automatically created with KYC verified status
- Wallet balance is set to $1000.00
- Password is hashed using bcrypt
- If the user already exists, the script will update the password and balance

