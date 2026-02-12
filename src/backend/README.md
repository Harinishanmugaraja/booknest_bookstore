# BookNest Backend API

A comprehensive RESTful API for the BookNest book review platform, built with Node.js, Express, and MongoDB.

## Features

- ✅ User authentication with JWT
- ✅ Full CRUD operations for books and reviews
- ✅ Advanced filtering, sorting, and pagination
- ✅ Text search functionality
- ✅ Rating system with automatic average calculation
- ✅ Review like/unlike functionality
- ✅ User profiles with activity tracking
- ✅ Input validation and error handling
- ✅ Security features (helmet, rate limiting, CORS)
- ✅ RESTful API design

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** express-validator
- **Security:** Helmet, CORS, bcryptjs
- **Development:** Nodemon

## Prerequisites

Before running this backend, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/booknest
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured PORT).

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register a new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |
| PUT | `/updateprofile` | Update user profile | Private |
| PUT | `/updatepassword` | Update password | Private |

### Book Routes (`/api/books`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all books (with filters) | Public |
| GET | `/:id` | Get single book | Public |
| POST | `/` | Create a book | Private |
| PUT | `/:id` | Update a book | Private (Owner) |
| DELETE | `/:id` | Delete a book | Private (Owner) |
| GET | `/search/:query` | Search books | Public |

### Review Routes (`/api/reviews`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all reviews | Public |
| GET | `/:id` | Get single review | Public |
| POST | `/` | Create a review | Private |
| PUT | `/:id` | Update a review | Private (Owner) |
| DELETE | `/:id` | Delete a review | Private (Owner) |
| POST | `/:id/like` | Like/unlike a review | Private |

### User Routes (`/api/users`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all users | Public |
| GET | `/:id` | Get single user | Public |
| GET | `/:id/books` | Get user's books | Public |
| GET | `/:id/reviews` | Get user's reviews | Public |

## Request Examples

### Register a User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create a Book (Authenticated)
```bash
POST /api/books
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "description": "A classic American novel set in the Jazz Age...",
  "genre": "Fiction",
  "year": 1925,
  "coverUrl": "https://example.com/cover.jpg"
}
```

### Create a Review (Authenticated)
```bash
POST /api/reviews
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "bookId": "BOOK_ID_HERE",
  "rating": 5,
  "comment": "Absolutely loved this book! A masterpiece."
}
```

### Get Books with Filters
```bash
GET /api/books?genre=Fiction&sortBy=rating&page=1&limit=12
```

## Query Parameters

### Books Endpoint
- `genre`: Filter by genre (e.g., Fiction, Mystery)
- `year`: Filter by publication year
- `sortBy`: Sort by title, author, year, or rating
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 12)

### Reviews Endpoint
- `bookId`: Filter reviews by book ID
- `userId`: Filter reviews by user ID
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. After logging in or registering, you'll receive a token that should be included in the Authorization header for protected routes:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database Models

### User Model
- name, email, password (hashed)
- avatar, bio, favoriteGenres
- booksAdded[], reviewsWritten[]

### Book Model
- title, author, description, genre, year
- coverUrl, isbn, publisher, pageCount, language
- addedBy (User reference)
- reviews[] (Review references)
- averageRating, totalReviews

### Review Model
- book (Book reference)
- user (User reference)
- rating (1-5)
- comment
- likes[] (User references)
- likesCount

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Helmet for security headers
- CORS configuration
- Rate limiting
- Input validation
- MongoDB injection prevention

## Connecting Frontend to Backend

In your React frontend, update the API base URL to point to this backend:

```javascript
// Create an axios instance or fetch wrapper
const API_URL = 'http://localhost:5000/api';

// Example: Login request
const response = await fetch(`${API_URL}/auth/login`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email, password })
});

const data = await response.json();
// Store token: localStorage.setItem('token', data.token);
```

For authenticated requests:
```javascript
const token = localStorage.getItem('token');
const response = await fetch(`${API_URL}/books`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(bookData)
});
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development/production |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/booknest |
| JWT_SECRET | Secret for JWT signing | your_secret_key |
| JWT_EXPIRE | JWT expiration time | 7d |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 |

## Deployment

### Deploy to Heroku
1. Create a Heroku app
2. Add MongoDB Atlas database
3. Set environment variables in Heroku dashboard
4. Deploy using Git

### Deploy to Railway/Render
1. Connect your GitHub repository
2. Set environment variables
3. Deploy with one click

## Testing the API

You can test the API using:
- **Postman**: Import the endpoints and test
- **Thunder Client**: VS Code extension
- **cURL**: Command-line tool
- **Browser**: For GET requests

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- Not found errors
- Server errors

## License

MIT

## Support

For questions or issues, please create an issue in the repository.
