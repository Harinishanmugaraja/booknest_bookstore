# BookNest Authentication Troubleshooting Guide

## Problem Description
Users experiencing authentication errors:
- **Signup:** Shows "User already exists with this email" error
- **Login:** Shows "Invalid credentials" error

## Changes Made

### 1. Enhanced Error Messaging
Updated `AuthContext.tsx` to return detailed error messages from the backend instead of just `true/false`:

```typescript
// Old: Promise<boolean>
// New: Promise<{ success: boolean; message?: string }>
```

Now you'll see the actual error message from the backend in toast notifications, making it easier to diagnose issues.

### 2. Updated UI Components
- **Login.tsx:** Now displays specific error messages from the backend
- **Signup.tsx:** Now displays specific error messages from the backend
- Removed the misleading "Demo" message from the login page

## Troubleshooting Steps

### Step 1: Check Backend Server
Ensure your backend server is running:

```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

### Step 2: Check MongoDB Connection
Verify your `.env` file in the `/backend` directory has:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Step 3: Clear Existing Data (If Needed)
If you're getting "User already exists" errors, you may have orphaned data in MongoDB:

**Option A: Using MongoDB Compass or Atlas UI**
1. Open your MongoDB database
2. Navigate to the `users` collection
3. Delete the user with the email you're trying to register
4. Try signup again

**Option B: Using MongoDB Shell**
```bash
mongosh "your_connection_string"
use booknest  # or your database name
db.users.deleteMany({ email: "test@example.com" })  # replace with your email
```

**Option C: Clear All Users (Development Only)**
```bash
mongosh "your_connection_string"
use booknest
db.users.deleteMany({})  # WARNING: Deletes ALL users
db.books.deleteMany({})  # Optional: also clear books
db.reviews.deleteMany({})  # Optional: also clear reviews
```

### Step 4: Test the Backend Directly
Test your backend API directly using curl or Postman:

**Test Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Test Signup:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

**Test Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Step 5: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages when you try to login/signup
4. Check the Network tab to see the actual API requests and responses

### Step 6: Check LocalStorage
If login is failing, clear your browser's localStorage:

```javascript
// In browser console:
localStorage.clear()
// Then refresh the page
```

## Common Issues & Solutions

### Issue: "User already exists with this email"
**Cause:** A user with this email already exists in the database (possibly from a previous failed signup attempt).

**Solution:** 
1. Delete the user from MongoDB (see Step 3 above)
2. Try a different email address
3. Make sure you're not trying to create the same user twice

### Issue: "Invalid credentials"
**Possible Causes:**
1. Wrong email or password
2. User doesn't exist in database
3. Password hashing issue
4. Email normalization issue (backend converts email to lowercase)

**Solutions:**
1. Make sure you're using the exact email you signed up with
2. Emails are case-insensitive (both frontend and backend lowercase them)
3. Password must be at least 6 characters
4. If you just signed up, make sure the signup was successful (check MongoDB)

### Issue: "Cannot read property 'success' of undefined"
**Cause:** Backend is not responding or returning unexpected format.

**Solutions:**
1. Check that backend server is running
2. Check that MONGODB_URI is correct
3. Check browser Network tab for the actual response
4. Verify API_BASE_URL in frontend is correct (should be `http://localhost:5000/api`)

### Issue: CORS Errors
**Cause:** Frontend and backend are on different origins and CORS is not configured.

**Solutions:**
1. Check backend `server.js` CORS configuration
2. Make sure frontend URL matches CORS origin
3. Default CORS allows `http://localhost:3000`

## Email Normalization Note
The backend automatically:
- Converts emails to lowercase
- Normalizes email format

So these are all treated as the same:
- `Test@Example.com`
- `test@example.com`
- `TEST@EXAMPLE.COM`

## Debugging Checklist
- [ ] Backend server is running on port 5000
- [ ] MongoDB is connected successfully
- [ ] `.env` file exists with correct MONGODB_URI and JWT_SECRET
- [ ] Frontend is making requests to `http://localhost:5000/api`
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows API requests are reaching the backend
- [ ] MongoDB contains the user you're trying to log in with
- [ ] You're using the correct email (case doesn't matter, but spelling does)
- [ ] Password is at least 6 characters
- [ ] LocalStorage has been cleared

## Next Steps After Fixing Auth
Once authentication is working:
1. Test creating a new book
2. Test adding reviews
3. Test editing your profile
4. Verify all CRUD operations work with the authenticated user

## Need More Help?
Check the browser console and backend server logs for specific error messages. The improved error handling will now show you exactly what's going wrong!
