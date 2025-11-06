# Debugging Server Error

## Steps to Debug

### 1. Check Backend Terminal
Look at the backend terminal where `npm run dev` is running. You should see:
- Error messages
- Stack traces
- Request details

### 2. Check What Error You're Getting

**In the app, check:**
- What exact error message appears?
- Is it during registration or login?
- What data are you trying to submit?

### 3. Common Issues

#### MongoDB Not Running
**Error:** `MongoDB connection error`
**Fix:** Start MongoDB
```bash
mongod
```

#### Validation Errors
**Error:** `First name is required` or similar
**Fix:** Make sure all required fields are filled:
- First Name
- Last Name
- Email (valid format)
- Phone Number
- Password (at least 6 characters)

#### User Already Exists
**Error:** `User with this email or phone already exists`
**Fix:** Use a different email/phone or use the test account:
- Email: `test@cashpay.com`
- Password: `test123456`

#### Network Issues
**Error:** `Cannot connect to server`
**Fix:** 
- Check backend is running
- Verify IP address in `src/services/api.ts`
- Test connection in browser: `http://10.250.81.26:5000/api/health`

### 4. Test the API Directly

**Test registration endpoint:**
```bash
curl -X POST http://10.250.81.26:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test2@cashpay.com",
    "phone": "0241234568",
    "password": "test123456"
  }'
```

**Test health endpoint:**
```bash
curl http://10.250.81.26:5000/api/health
```

### 5. Check Backend Logs

The backend now logs:
- All errors with stack traces
- Request details (method, URL, body)
- MongoDB connection status

Look for these in the backend terminal.

### 6. Enable More Debugging

If you need more details, the backend will show:
- Full error messages in development mode
- Stack traces
- Request/response details

## Still Having Issues?

1. **Share the exact error message** from the app
2. **Share the backend terminal output** (error logs)
3. **Check MongoDB** is running and accessible
4. **Verify all environment variables** in `backend/.env`

