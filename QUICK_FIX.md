# Quick Fix: Cannot Connect to Server

## The Problem
You're getting: "Cannot connect to server. Please make sure the backend is running and check your network connection."

## Quick Solution

### Step 1: Check Backend is Running ✅
The backend IS running on port 5000. Verified!

### Step 2: Update API URL for Your Device

**If you're testing on a PHYSICAL DEVICE (phone):**

1. Open `src/services/api.ts`
2. Find the `getApiUrl()` function
3. Uncomment the line with your IP address and comment out localhost

**For Physical Device:**
```typescript
// Comment this:
return 'http://localhost:5000/api';

// Uncomment this (use your IP):
return 'http://10.250.81.26:5000/api';
```

**If you're testing on ANDROID EMULATOR:**
- Keep: `return 'http://10.0.2.2:5000/api';`
- Comment out the physical device line

**If you're testing on iOS SIMULATOR:**
- Keep: `return 'http://localhost:5000/api';`
- Comment out the physical device line

### Step 3: Make Sure Device and Computer are on Same Network
- Your phone and computer must be on the same Wi-Fi network
- Check that both are connected to the same network

### Step 4: Test Connection
1. On your computer browser, open: `http://localhost:5000/api/health`
   - Should show: `{"status":"OK","message":"CashPay API is running"}`

2. On your phone browser (same Wi-Fi), open: `http://10.250.81.26:5000/api/health`
   - Should show the same JSON response
   - If this doesn't work, try the other IP addresses:
     - `http://192.168.56.1:5000/api/health`
     - `http://192.168.137.1:5000/api/health`

### Step 5: Restart Expo App
After changing the API URL:
1. Stop the Expo app (Ctrl+C)
2. Clear cache: `npm start -- --reset-cache`
3. Reload the app on your device

## Your IP Addresses
- **10.250.81.26** ← Try this first (main network)
- 192.168.56.1 (VirtualBox/Hyper-V)
- 192.168.137.1 (Mobile hotspot)

## Still Not Working?

1. **Check Firewall**: Windows Firewall might be blocking port 5000
   - Go to Windows Defender Firewall
   - Allow Node.js through firewall

2. **Try Different IP**: Test each IP address in your phone browser first

3. **Check Backend Logs**: Look at the backend terminal for any errors

4. **Verify MongoDB**: Make sure MongoDB is running

