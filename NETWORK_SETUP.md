# Network Setup Guide

## Fixing "Network Request Failed" Error

If you're getting "Network request failed" when trying to sign up or use the app, follow these steps:

### 1. Start the Backend Server

First, make sure the backend is running:

```bash
cd backend
npm install  # If you haven't already
npm run dev  # or npm start
```

The backend should be running on `http://localhost:5000`

### 2. Check if Backend is Running

Open your browser and go to: `http://localhost:5000/api/health`

You should see: `{"status":"OK","message":"CashPay API is running"}`

### 3. Fix API URL for Physical Device

**If testing on a physical device (not emulator):**

`localhost` won't work on a physical device. You need to use your computer's IP address.

#### Find Your Computer's IP Address:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" under your active network adapter (usually starts with 192.168.x.x or 10.x.x.x)

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" under your active network interface

#### Update API URL:

Edit `src/services/api.ts` and change:

```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:5000/api'  // Change this
  : 'https://your-production-api.com/api';
```

To:

```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://YOUR_IP_ADDRESS:5000/api'  // Example: 'http://192.168.1.100:5000/api'
  : 'https://your-production-api.com/api';
```

**Example:**
```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.105:5000/api'
  : 'https://your-production-api.com/api';
```

### 4. Make Sure Device and Computer are on Same Network

- Your phone and computer must be on the same Wi-Fi network
- Make sure firewall isn't blocking port 5000

### 5. Test Connection

After updating the IP address:
1. Restart the Expo app (shake device → Reload)
2. Try signing up again

### 6. For iOS Simulator/Android Emulator

If using an emulator/simulator:
- **iOS Simulator**: Use `localhost` (should work)
- **Android Emulator**: Use `10.0.2.2` instead of `localhost`

Update the API URL:
```typescript
const API_BASE_URL = __DEV__ 
  ? Platform.OS === 'android' 
    ? 'http://10.0.2.2:5000/api'  // Android emulator
    : 'http://localhost:5000/api'  // iOS simulator
  : 'https://your-production-api.com/api';
```

Don't forget to import Platform:
```typescript
import { Platform } from 'react-native';
```

### 7. Troubleshooting

**Still getting errors?**

1. **Check backend logs** - Look at the terminal where backend is running for errors
2. **Check MongoDB** - Make sure MongoDB is running:
   ```bash
   # Windows
   mongod
   
   # Or check if MongoDB service is running
   ```
3. **Check firewall** - Windows Firewall might be blocking port 5000
4. **Try ping** - From your device, try to ping your computer's IP
5. **Check CORS** - Backend should have CORS enabled (already configured)

### Quick Test

To quickly test if the backend is accessible:

1. On your computer, open: `http://localhost:5000/api/health`
2. On your phone browser (same Wi-Fi), open: `http://YOUR_IP:5000/api/health`

Both should show the same JSON response.

