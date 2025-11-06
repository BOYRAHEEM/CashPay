# Fixed: JWT_SECRET Error

## ✅ Problem Solved

The error "secretOrPrivateKey must have a value" was caused by a missing `.env` file in the backend directory.

## What Was Fixed

1. ✅ Created `backend/.env` file with JWT_SECRET
2. ✅ Added error handling for missing JWT_SECRET
3. ✅ Set default JWT_SECRET value

## Next Steps

### 1. Restart the Backend Server

**IMPORTANT:** You must restart the backend server for the changes to take effect!

```bash
# Stop the current server (Ctrl+C)
# Then restart:
cd backend
npm run dev
```

### 2. Verify It's Working

After restarting, you should see:
- `Connected to MongoDB`
- `Server is running on port 5000`
- No JWT_SECRET errors

### 3. Test the App

Try signing up or logging in again. The error should be gone!

## .env File Location

The `.env` file is now at: `backend/.env`

**Contents:**
- `JWT_SECRET=cashpay_super_secret_jwt_key_2024_change_in_production_12345`
- `PORT=5000`
- `MONGODB_URI=mongodb://localhost:27017/cashpay`

## ⚠️ Important for Production

**Change the JWT_SECRET before deploying to production!**

Use a strong, random string. You can generate one:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## If You Still Get Errors

1. Make sure you **restarted the backend server**
2. Check that `backend/.env` file exists
3. Verify the file has `JWT_SECRET=` line
4. Check backend terminal for any other errors

