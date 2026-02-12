# BookNest Authentication Flow Diagram

## 📊 Complete Authentication Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                     USER INITIATES AUTH                               │
│                  (Login Page / Signup Page)                           │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      FRONTEND VALIDATION                              │
│  • Email format check                                                 │
│  • Password length (min 6 chars)                                      │
│  • Passwords match (signup only)                                      │
│  • Required fields filled                                             │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                      ✅ Validation Passed
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   AUTH CONTEXT FUNCTION CALLED                        │
│  • signup(name, email, password)                                      │
│  • login(email, password)                                             │
│  • Loading state = true                                               │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      API LAYER (lib/api.ts)                           │
│  • Console log: 📡 Making request to /auth/register or /auth/login   │
│  • Add Authorization header (if token exists)                         │
│  • Send POST request to backend                                       │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   BACKEND RECEIVES REQUEST                            │
│                  (Express Server - Port 5000)                         │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    EXPRESS VALIDATOR RUNS                             │
│  • Validate email format                                              │
│  • Validate password requirements                                     │
│  • Normalize email (lowercase, trim)                                  │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                ┌────────────────┴────────────────┐
                │                                  │
          ✅ VALID                           ❌ INVALID
                │                                  │
                ▼                                  ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│   AUTH CONTROLLER            │  │  RETURN ERROR RESPONSE       │
│   (signup/login function)    │  │  { success: false,           │
│                              │  │    message: "Validation err" }│
└──────────┬───────────────────┘  └──────────────┬───────────────┘
           │                                      │
           ▼                                      │
    FOR SIGNUP                                    │
┌──────────────────────────────┐                 │
│  CHECK IF USER EXISTS        │                 │
│  User.findOne({ email })     │                 │
└──────────┬───────────────────┘                 │
           │                                      │
    ┌──────┴──────┐                              │
    │             │                               │
 EXISTS      DOESN'T EXIST                        │
    │             │                               │
    │             ▼                               │
    │  ┌─────────────────────────┐               │
    │  │ CREATE USER IN MONGODB  │               │
    │  │ • Hash password (bcrypt)│               │
    │  │ • Generate avatar URL   │               │
    │  │ • Save to database      │               │
    │  └──────────┬──────────────┘               │
    │             │                               │
    │             ▼                               │
    │  ┌─────────────────────────┐               │
    │  │  GENERATE JWT TOKEN     │               │
    │  │  jwt.sign({ id })       │               │
    │  └──────────┬──────────────┘               │
    │             │                               │
    │             ▼                               │
    │  ┌─────────────────────────┐               │
    │  │ RETURN SUCCESS          │               │
    │  │ { success: true,        │               │
    │  │   token: "...",         │               │
    │  │   user: {...} }         │               │
    │  └──────────┬──────────────┘               │
    │             │                               │
    ▼             │                               │
┌────────────────┐│                               │
│ RETURN ERROR   ││                               │
│ { success:     ││                               │
│   false,       ││                               │
│   message:     ││                               │
│   "User exists"││                               │
│ }              ││                               │
└───────┬────────┘│                               │
        │         │                               │
        └─────────┴───────────────────────────────┘
                  │
                  ▼
    FOR LOGIN
┌──────────────────────────────┐
│  FIND USER BY EMAIL          │
│  User.findOne({ email })     │
│  .select('+password')        │
└──────────┬───────────────────┘
           │
    ┌──────┴──────┐
    │             │
 FOUND        NOT FOUND
    │             │
    │             ▼
    │  ┌─────────────────────────┐
    │  │ RETURN ERROR            │
    │  │ { success: false,       │
    │  │   message: "Invalid     │
    │  │   credentials" }        │
    │  └──────────┬──────────────┘
    │             │                
    ▼             │                
┌──────────────────────────────┐ │
│ COMPARE PASSWORD             │ │
│ bcrypt.compare(password,     │ │
│   user.password)             │ │
└──────────┬───────────────────┘ │
           │                     │
    ┌──────┴──────┐              │
    │             │              │
 MATCH        NO MATCH           │
    │             │              │
    │             ▼              │
    │  ┌─────────────────────┐  │
    │  │ RETURN ERROR        │  │
    │  │ { success: false,   │  │
    │  │   message: "Invalid │  │
    │  │   credentials" }    │  │
    │  └──────────┬──────────┘  │
    │             │              │
    ▼             │              │
┌──────────────────────────────┐ │
│  GENERATE JWT TOKEN          │ │
│  jwt.sign({ id })            │ │
└──────────┬───────────────────┘ │
           │                     │
           ▼                     │
┌──────────────────────────────┐ │
│ RETURN SUCCESS               │ │
│ { success: true,             │ │
│   token: "...",              │ │
│   user: {...} }              │ │
└──────────┬───────────────────┘ │
           │                     │
           └─────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   BACKEND SENDS RESPONSE                              │
│  • Status code (200, 201, 400, 401, 500)                             │
│  • JSON body with success, message, token, user                       │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   API LAYER RECEIVES RESPONSE                         │
│  ✅ Success: Console log response                                     │
│  ❌ Error: Console log error details                                  │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                ┌────────────────┴────────────────┐
                │                                  │
          ✅ SUCCESS                           ❌ ERROR
                │                                  │
                ▼                                  ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ AUTH CONTEXT SUCCESS PATH    │  │ AUTH CONTEXT ERROR PATH      │
│ • Store token in localStorage│  │ • Extract error message      │
│ • Store user in localStorage │  │ • Console.error message      │
│ • Update user state          │  │ • Return { success: false,   │
│ • Return { success: true }   │  │   message: "..." }           │
└──────────┬───────────────────┘  └──────────────┬───────────────┘
           │                                      │
           └──────────────────┬───────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────┐
│                 LOGIN/SIGNUP PAGE HANDLES RESULT                      │
│  • Loading state = false                                              │
│  • Show toast notification with result                                │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                ┌────────────────┴────────────────┐
                │                                  │
          ✅ SUCCESS                           ❌ ERROR
                │                                  │
                ▼                                  ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ SHOW SUCCESS TOAST           │  │ SHOW ERROR TOAST             │
│ "Welcome back!" or           │  │ With SPECIFIC error message: │
│ "Account created!"           │  │ • "User already exists..."   │
│                              │  │ • "Invalid credentials"      │
│ NAVIGATE TO HOME PAGE        │  │ • "Password too short"       │
│ navigate('/')                │  │ etc.                         │
└──────────────────────────────┘  └──────────────────────────────┘
```

## 🔄 Request/Response Examples

### Successful Signup

**Request:**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=John%20Doe",
    "createdAt": "2025-10-04T10:30:00.000Z"
  }
}
```

**Frontend Console:**
```
📡 API Base URL: http://localhost:5000/api
✅ API Response: /auth/register { success: true, ... }
```

**UI Result:**
- ✅ Green toast: "Account created! Welcome to BookNest!"
- Redirect to home page
- User is logged in

---

### Failed Signup (Email Exists)

**Request:**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

**Frontend Console:**
```
❌ API Error: /auth/register { success: false, message: "User already exists with this email" }
Signup error: User already exists with this email
```

**UI Result:**
- ❌ Red toast: "Signup failed - User already exists with this email"
- Stay on signup page
- User can try different email or go to login

---

### Successful Login

**Request:**
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=John%20Doe"
  }
}
```

**Frontend Console:**
```
✅ API Response: /auth/login { success: true, ... }
```

**UI Result:**
- ✅ Green toast: "Welcome back! You have successfully logged in."
- Redirect to home page
- User is logged in

---

### Failed Login (Invalid Credentials)

**Request:**
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```

**Response:**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

**Frontend Console:**
```
❌ API Error: /auth/login { success: false, message: "Invalid credentials" }
Login error: Invalid credentials
```

**UI Result:**
- ❌ Red toast: "Login failed - Invalid credentials"
- Stay on login page
- User can try again

---

## 🎨 UI States

### Loading State
```
┌─────────────────────────────────┐
│  Email: john@example.com        │
│  Password: ••••••••             │
│                                 │
│  ┌───────────────────────────┐ │
│  │  🔄 Signing in...         │ │  ← Button disabled, shows loading
│  └───────────────────────────┘ │
└─────────────────────────────────┘
```

### Success State
```
┌────────────────────────────────────┐
│  ✅ Welcome back!                  │
│  You have successfully logged in.  │
└────────────────────────────────────┘
         ↓
   Redirects to home page
```

### Error State
```
┌────────────────────────────────────┐
│  ❌ Login failed                   │
│  Invalid credentials               │
└────────────────────────────────────┘
         ↓
   Stays on login page
```

---

## 🔍 Debug Points

At each stage, you can check:

1. **Browser Console** - See API logs
2. **Network Tab** - See actual HTTP requests/responses
3. **Backend Terminal** - See server logs
4. **MongoDB** - Verify data was created/updated
5. **LocalStorage** - Check token and user data

---

## 📝 Key Improvements Summary

| Stage | Before | After |
|-------|--------|-------|
| **Frontend Validation** | Basic | Same (still basic) |
| **API Layer** | Silent | Logs all requests/responses |
| **Backend Processing** | Working | Same (still working) |
| **Error Handling** | Generic messages | Specific messages |
| **UI Feedback** | "Login failed" | "Invalid credentials" |
| **Loading States** | None | Shows "Signing in..." |
| **Debugging** | Hard | Easy (console logs) |

---

**This flow ensures users always know exactly what went wrong and how to fix it!**
