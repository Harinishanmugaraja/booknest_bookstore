# BookNest Authentication Quick Start Guide

## What Changed

I've enhanced the authentication system to provide **detailed error messages** from the backend, making it much easier to diagnose login and signup issues.

### Before:
- Generic error messages ("Login failed", "Signup failed")
- No indication of what went wrong
- Had to check backend logs manually

### After:
- Specific error messages from the backend
- Real-time error feedback in toast notifications
- Enhanced console logging for debugging
- Backend test script for verification

## How to Use

### 1. Start the Backend Server

```bash
cd backend
npm install  # if you haven't already
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

### 2. Test Backend (Optional but Recommended)

Run the test script to verify your backend is working:

```bash
cd backend
node test-auth.js
```

This will:
- Test the health check endpoint
- Attempt to register a test user
- Attempt to login with that user
- Verify the JWT token works

### 3. Start the Frontend

```bash
npm install  # if you haven't already
npm run dev
```

### 4. Try Signing Up

1. Go to http://localhost:3000/signup
2. Fill in your details:
   - **Name:** Your Name
   - **Email:** your.email@example.com
   - **Password:** at least 6 characters
   - **Confirm Password:** same as above

3. Click "Create Account"

**What to expect:**
- ✅ **Success:** You'll see "Account created! Welcome to BookNest!" and be redirected to home
- ❌ **Error:** You'll see a specific error message like:
  - "User already exists with this email" → Use a different email or login instead
  - Other validation errors will be shown clearly

### 5. Try Logging In

1. Go to http://localhost:3000/login
2. Enter your credentials
3. Click "Sign In"

**What to expect:**
- ✅ **Success:** You'll see "Welcome back!" and be redirected to home
- ❌ **Error:** You'll see a specific error message like:
  - "Invalid credentials" → Check your email and password
  - Make sure you're using the exact email you signed up with (case doesn't matter)

## Debugging Tips

### Check the Console

Open your browser's DevTools (F12) and look at the Console tab. You'll now see:
- `📡 API Base URL:` Shows where the frontend is trying to connect
- `✅ API Response:` Shows successful API calls
- `❌ API Error:` Shows failed API calls with detailed error messages

### Common Issues

#### "User already exists with this email"
**Cause:** You (or someone) already registered with this email.

**Solutions:**
1. Try logging in instead of signing up
2. Use a different email address
3. Clear the user from MongoDB (see AUTH_TROUBLESHOOTING.md)

#### "Invalid credentials"
**Cause:** Email or password is incorrect.

**Solutions:**
1. Double-check your email (spelling matters, case doesn't)
2. Make sure password is correct
3. Verify the user exists in MongoDB
4. Try running the backend test script with the same credentials

#### CORS Errors
**Cause:** Frontend can't communicate with backend.

**Solutions:**
1. Make sure backend is running on port 5000
2. Make sure frontend is running on port 3000
3. Check backend CORS settings in server.js

#### "Cannot read property 'success' of undefined"
**Cause:** Backend is not responding.

**Solutions:**
1. Make sure backend server is running
2. Check that MongoDB is connected
3. Verify API_BASE_URL is correct (`http://localhost:5000/api`)

## Error Message Reference

### Backend Error Messages

| Message | Meaning | Solution |
|---------|---------|----------|
| "User already exists with this email" | Email is already registered | Login or use different email |
| "Invalid credentials" | Wrong email or password | Check your credentials |
| "Name must be between 2 and 50 characters" | Name validation failed | Use a valid name |
| "Please provide a valid email" | Email format invalid | Use proper email format |
| "Password must be at least 6 characters" | Password too short | Use longer password |
| "Token expired or invalid" | JWT token expired | Login again |

## What's Next?

After successfully logging in:
1. **Add a Book:** Click "Add Book" to create your first book entry
2. **Write a Review:** Navigate to any book and add your review
3. **Edit Profile:** Go to your profile to update your information
4. **Explore:** Browse books, search, filter, and enjoy BookNest!

## Files Modified

1. `/contexts/AuthContext.tsx` - Enhanced to return error messages
2. `/pages/Login.tsx` - Updated to display specific errors
3. `/pages/Signup.tsx` - Updated to display specific errors
4. `/lib/api.ts` - Added console logging for debugging

## Additional Resources

- **Full Troubleshooting:** See `AUTH_TROUBLESHOOTING.md`
- **Backend Test Script:** `/backend/test-auth.js`
- **API Documentation:** `/backend/README.md`

## Need Help?

1. Check the browser console for detailed error logs
2. Check the backend terminal for server logs
3. Run the backend test script: `node backend/test-auth.js`
4. Review AUTH_TROUBLESHOOTING.md for detailed solutions
5. Check MongoDB to verify user data

---

**Remember:** All emails are automatically converted to lowercase, so `Test@Example.com` and `test@example.com` are the same user!
