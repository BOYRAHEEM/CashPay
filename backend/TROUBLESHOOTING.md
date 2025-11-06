# Troubleshooting Guide

## Port Already in Use Error

If you get `Error: listen EADDRINUSE: address already in use :::5000`:

### Windows:
1. Find the process using port 5000:
   ```bash
   netstat -ano | findstr :5000
   ```

2. Kill the process (replace PID with the number from step 1):
   ```bash
   taskkill /PID <PID> /F
   ```

3. Or change the port in `.env`:
   ```
   PORT=5001
   ```

### Mac/Linux:
1. Find the process:
   ```bash
   lsof -i :5000
   ```

2. Kill the process:
   ```bash
   kill -9 <PID>
   ```

## MongoDB Connection Issues

If you get MongoDB connection errors:

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   mongod
   
   # Or check services
   services.msc
   ```

2. **Check connection string in `.env`:**
   ```
   MONGODB_URI=mongodb://localhost:27017/cashpay
   ```

3. **For MongoDB Atlas (cloud):**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cashpay
   ```

## Duplicate Index Warning

If you see: `Warning: Duplicate schema index on {"reference":1}`

This has been fixed in the Transaction model. The warning should disappear after restarting the server.

## Network Request Failed (Frontend)

See `NETWORK_SETUP.md` for detailed instructions on:
- Setting up API URL for physical devices
- Configuring for emulators
- Troubleshooting network issues

## Common Issues

### Backend won't start
- Check if MongoDB is running
- Check if port 5000 is available
- Check `.env` file exists and has correct values

### Frontend can't connect to backend
- Make sure backend is running
- Check API URL in `src/services/api.ts`
- For physical device, use computer's IP address
- Check firewall settings

### Test user not working
- Run: `npm run create-test-user` in backend directory
- Check MongoDB connection
- Verify user was created in database

