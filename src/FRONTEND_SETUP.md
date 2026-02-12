# BookNest Frontend - Backend Integration Setup

## Prerequisites

Before using the integrated frontend, make sure you have:

1. **Backend Server Running**: The backend API must be running on `http://localhost:5000`
   - See `/backend/README.md` for backend setup instructions
   - MongoDB must be connected and running

2. **Environment Variables**: Create a `.env` file in the root directory

## Setup Instructions

### 1. Create Environment File

Copy the example environment file:
```bash
cp .env.example .env
```

The `.env` file should contain:
```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies (if needed)

The project already uses axios which is automatically imported. No additional installation needed.

### 3. Start the Backend Server

Navigate to the backend directory and start the server:
```bash
cd backend
npm install
npm run dev
```

The backend should now be running on `http://localhost:5000`

### 4. Verify MongoDB Connection

Make sure MongoDB is running:
- **Local MongoDB**: Start MongoDB service
- **MongoDB Atlas**: Ensure your connection string is correct in `/backend/.env`

### 5. Test the Connection

1. **Sign Up**: Create a new account on the signup page
   - Data will be stored in MongoDB
   - You'll receive a JWT token

2. **Login**: Login with your credentials
   - Your session will be authenticated via JWT

3. **Add a Book**: Click "Add Book" to create your first book
   - Book will be saved to the database

4. **Add a Review**: Go to a book details page and add a review
   - Review count will update automatically

## How It Works

### Authentication Flow

1. **Signup/Login**: 
   - Frontend sends credentials to `/api/auth/register` or `/api/auth/login`
   - Backend returns a JWT token
   - Token is stored in `localStorage`
   - Token is automatically included in all subsequent requests

2. **Protected Routes**:
   - Axios interceptor adds `Authorization: Bearer <token>` header
   - Backend validates the token
   - If token expires, user is redirected to login

### Data Flow

1. **Books**:
   - `GET /api/books` - Fetch all books with filters/pagination
   - `GET /api/books/:id` - Get single book details
   - `POST /api/books` - Create new book (authenticated)
   - `PUT /api/books/:id` - Update book (owner only)
   - `DELETE /api/books/:id` - Delete book (owner only)

2. **Reviews**:
   - `GET /api/reviews?bookId=xxx` - Get reviews for a book
   - `POST /api/reviews` - Create review (authenticated)
   - `PUT /api/reviews/:id` - Update review (owner only)
   - `DELETE /api/reviews/:id` - Delete review (owner only)

3. **Users**:
   - `GET /api/auth/me` - Get current user profile
   - `PUT /api/auth/updateprofile` - Update profile

## API Integration Files

### Core API Files

- `/lib/api.ts` - Axios configuration and API methods
  - Exports: `authAPI`, `booksAPI`, `reviewsAPI`, `usersAPI`
  - Handles authentication tokens automatically
  - Centralized error handling

### Updated Components

1. **Authentication**:
   - `/contexts/AuthContext.tsx` - Uses real API for auth
   - `/pages/Login.tsx` - Async login with API
   - `/pages/Signup.tsx` - Async signup with API

2. **Books**:
   - `/pages/Home.tsx` - Fetches books from API with pagination
   - `/pages/BookDetails.tsx` - Fetches book and reviews from API
   - `/pages/AddEditBook.tsx` - Creates/updates books via API

3. **Reviews**:
   - Book details page handles review creation/deletion via API
   - Review count updates automatically

## Troubleshooting

### 1. "Failed to load books" Error

**Problem**: Frontend can't connect to backend

**Solutions**:
- Check if backend is running on `http://localhost:5000`
- Verify `VITE_API_URL` in `.env` file
- Check browser console for CORS errors
- Ensure backend `.env` has `FRONTEND_URL=http://localhost:3000`

### 2. "Please login" After Refresh

**Problem**: Token expired or invalid

**Solutions**:
- Check if JWT_SECRET is set in backend `.env`
- Verify JWT_EXPIRE is set appropriately
- Clear localStorage and login again

### 3. "Review count not updating"

**Problem**: Book rating/count not syncing

**Solutions**:
- Check backend MongoDB connection
- Verify review was actually created (check MongoDB)
- Check browser console for errors
- Refresh the page to see updated counts

### 4. "Signup data not stored"

**Problem**: New user registration failing

**Solutions**:
- Check MongoDB is running and connected
- Verify backend logs for errors
- Check if email already exists
- Ensure all required fields are filled

### 5. CORS Errors

**Problem**: Browser blocking API requests

**Solutions**:
- Verify backend CORS configuration in `server.js`
- Check `FRONTEND_URL` in backend `.env`
- Restart backend server after changing env variables

## Development Tips

### Testing the API

Use browser DevTools Network tab to inspect API calls:
- Check request headers (should include Authorization token)
- Check response status codes
- View request/response payloads

### Viewing Data

Use MongoDB Compass or similar tool to view your data:
- Connect to your MongoDB instance
- Browse `booknest` database
- View `users`, `books`, and `reviews` collections

### API Response Format

All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": { ... }
}
```

## Features Enabled

✅ User registration and authentication
✅ JWT token-based sessions
✅ CRUD operations for books
✅ CRUD operations for reviews
✅ Automatic rating calculations
✅ Review count updates
✅ User-specific content (edit/delete own books)
✅ Search and filtering
✅ Pagination
✅ Error handling and user feedback

## Next Steps

1. **Deploy Backend**: Deploy to Heroku, Railway, or Render
2. **Deploy Frontend**: Update VITE_API_URL to production API
3. **Add Features**: 
   - Profile page with user's books/reviews
   - Book search autocomplete
   - Review likes/dislikes
   - User avatars upload
   - Email verification

## Support

If you encounter issues:
1. Check browser console for errors
2. Check backend terminal for errors
3. Verify MongoDB is connected
4. Review the backend logs
5. Test API endpoints directly (Postman/Thunder Client)
