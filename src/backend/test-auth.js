/**
 * BookNest Backend Authentication Test Script
 * 
 * This script tests the authentication endpoints directly.
 * Run with: node test-auth.js
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(color, ...args) {
  console.log(color, ...args, colors.reset);
}

async function testHealthCheck() {
  log(colors.blue, '\n📡 Testing Health Check...');
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    log(colors.green, '✅ Health check passed:', response.data);
    return true;
  } catch (error) {
    log(colors.red, '❌ Health check failed:', error.message);
    log(colors.yellow, '   Make sure the backend server is running!');
    return false;
  }
}

async function testRegister(name, email, password) {
  log(colors.blue, '\n📝 Testing User Registration...');
  log(colors.bright, `   Name: ${name}`);
  log(colors.bright, `   Email: ${email}`);
  
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, {
      name,
      email,
      password,
    });
    
    if (response.data.success) {
      log(colors.green, '✅ Registration successful!');
      log(colors.bright, '   User ID:', response.data.user.id);
      log(colors.bright, '   Token:', response.data.token.substring(0, 20) + '...');
      return { success: true, token: response.data.token, user: response.data.user };
    } else {
      log(colors.red, '❌ Registration failed:', response.data.message);
      return { success: false };
    }
  } catch (error) {
    if (error.response) {
      log(colors.red, '❌ Registration failed:', error.response.data.message);
      if (error.response.data.message.includes('already exists')) {
        log(colors.yellow, '   → This email is already registered. Try logging in or use a different email.');
      }
    } else {
      log(colors.red, '❌ Registration error:', error.message);
    }
    return { success: false };
  }
}

async function testLogin(email, password) {
  log(colors.blue, '\n🔐 Testing User Login...');
  log(colors.bright, `   Email: ${email}`);
  
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password,
    });
    
    if (response.data.success) {
      log(colors.green, '✅ Login successful!');
      log(colors.bright, '   User ID:', response.data.user.id);
      log(colors.bright, '   Name:', response.data.user.name);
      log(colors.bright, '   Token:', response.data.token.substring(0, 20) + '...');
      return { success: true, token: response.data.token, user: response.data.user };
    } else {
      log(colors.red, '❌ Login failed:', response.data.message);
      return { success: false };
    }
  } catch (error) {
    if (error.response) {
      log(colors.red, '❌ Login failed:', error.response.data.message);
      if (error.response.data.message.includes('Invalid credentials')) {
        log(colors.yellow, '   → Check that the email and password are correct.');
        log(colors.yellow, '   → Make sure the user is registered first.');
      }
    } else {
      log(colors.red, '❌ Login error:', error.message);
    }
    return { success: false };
  }
}

async function testGetMe(token) {
  log(colors.blue, '\n👤 Testing Get Current User...');
  
  try {
    const response = await axios.get(`${API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    
    if (response.data.success) {
      log(colors.green, '✅ Get user successful!');
      log(colors.bright, '   User:', JSON.stringify(response.data.user, null, 2));
      return { success: true };
    } else {
      log(colors.red, '❌ Get user failed:', response.data.message);
      return { success: false };
    }
  } catch (error) {
    if (error.response) {
      log(colors.red, '❌ Get user failed:', error.response.data.message);
    } else {
      log(colors.red, '❌ Get user error:', error.message);
    }
    return { success: false };
  }
}

async function runTests() {
  log(colors.bright, '\n╔════════════════════════════════════════╗');
  log(colors.bright, '║  BookNest Authentication Test Suite   ║');
  log(colors.bright, '╚════════════════════════════════════════╝');
  
  // Test credentials
  const testUser = {
    name: 'Test User',
    email: 'testuser@example.com',
    password: 'testpass123',
  };
  
  // Step 1: Health check
  const healthOk = await testHealthCheck();
  if (!healthOk) {
    log(colors.red, '\n❌ Backend server is not running. Exiting tests.');
    process.exit(1);
  }
  
  // Step 2: Try to register
  let registerResult = await testRegister(testUser.name, testUser.email, testUser.password);
  
  // Step 3: Try to login
  let loginResult = await testLogin(testUser.email, testUser.password);
  
  // Step 4: If login successful, test getMe
  if (loginResult.success && loginResult.token) {
    await testGetMe(loginResult.token);
  }
  
  // Summary
  log(colors.bright, '\n╔════════════════════════════════════════╗');
  log(colors.bright, '║           Test Summary                 ║');
  log(colors.bright, '╚════════════════════════════════════════╝');
  
  if (registerResult.success) {
    log(colors.green, '✅ Registration: PASSED');
  } else {
    log(colors.yellow, '⚠️  Registration: SKIPPED (user may already exist)');
  }
  
  if (loginResult.success) {
    log(colors.green, '✅ Login: PASSED');
  } else {
    log(colors.red, '❌ Login: FAILED');
  }
  
  log(colors.bright, '\n📋 Next Steps:');
  log(colors.bright, '   1. If registration shows "already exists", that\'s OK - try login');
  log(colors.bright, '   2. If login works here but not in the app, check the frontend');
  log(colors.bright, '   3. Check MongoDB to see if the user was created');
  log(colors.bright, '   4. Use these same credentials in the frontend app\n');
}

// Run the tests
runTests().catch((error) => {
  log(colors.red, '\n❌ Unexpected error:', error);
  process.exit(1);
});
