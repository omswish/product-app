# Quick Start Guide

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Step 1: Clone/Navigate to Project
```bash
cd /Users/omkar.s/Code/ouc-day6
```

### Step 2: Backend Setup

#### 2.1 Install Backend Dependencies
```bash
cd backend
npm install
```

#### 2.2 Create PostgreSQL Database
```bash
# Create the database
createdb ecommerce_db

# Or using psql:
psql -U postgres
CREATE DATABASE ecommerce_db;
\q
```

#### 2.3 Create .env File
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# Make sure to set:
# - DB_USER (default: postgres)
# - DB_PASSWORD (your postgres password)
# - DB_HOST (default: localhost)
# - DB_PORT (default: 5432)
# - DB_NAME (default: ecommerce_db)
# - JWT_SECRET (any strong random string)
```

#### 2.4 Initialize Database Tables
```bash
# The database will auto-initialize when you start the server
# Or manually run:
node initDb.js
```

### Step 3: Frontend Setup

#### 3.1 Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 4: Running the Application

#### Terminal 1 - Start Backend
```bash
cd backend
npm run dev
# Server will run on http://localhost:5000
```

#### Terminal 2 - Start Frontend
```bash
cd frontend
npm start
# App will open on http://localhost:3000
```

## Testing the Application

### 1. Register a New User
- Navigate to http://localhost:3000/register
- Enter username, email, and password
- Click "Register"

### 2. Login
- Navigate to http://localhost:3000/login
- Enter your email and password
- Click "Login"

### 3. View Products
- After login, you'll be redirected to the products page
- Browse products from FakeStore API
- Click "Logout" to exit

## API Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get All Products
```bash
curl http://localhost:5000/api/products/all
```

### Get Product by ID
```bash
curl http://localhost:5000/api/products/1
```

### Get Products by Category
```bash
curl http://localhost:5000/api/products/category/electronics
```

## Common Issues and Solutions

### Issue: PostgreSQL Connection Error
**Solution:**
1. Ensure PostgreSQL is running: `brew services start postgresql` (macOS)
2. Check .env credentials match your PostgreSQL setup
3. Verify database exists: `psql -l | grep ecommerce_db`

### Issue: Port 5000 Already in Use
**Solution:**
1. Change BACKEND_PORT in .env to another port (e.g., 5001)
2. Or kill the process using port 5000:
   ```bash
   lsof -i :5000
   kill -9 <PID>
   ```

### Issue: CORS Error in Frontend
**Solution:**
- CORS is already enabled in the backend
- Frontend proxy is configured in package.json
- Ensure backend is running on http://localhost:5000

### Issue: npm install fails
**Solution:**
1. Clear npm cache: `npm cache clean --force`
2. Delete node_modules and package-lock.json
3. Run `npm install` again

## Project Structure Overview

```
ouc-day6/
├── backend/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection
│   ├── controllers/
│   │   ├── authController.js    # Login/Register logic
│   │   └── productController.js # FakeStore API integration
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── productRoutes.js     # Product endpoints
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                # Main server
│   └── initDb.js                # Database initialization
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── ProductCard.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Products.js
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Products.css
│   │   │   ├── ProductCard.css
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── .gitignore
│   └── package.json
│
├── .gitignore
├── README.md
└── QUICKSTART.md (this file)
```

## Features Implemented

✅ **Authentication**
- User registration with email and password
- Secure login with JWT tokens
- Password hashing with bcryptjs
- Protected routes

✅ **Database**
- PostgreSQL integration
- User table for authentication
- Auto-initialization of schema

✅ **API Integration**
- FakeStore API integration
- Fetch all products
- Fetch product by ID
- Fetch products by category

✅ **Frontend**
- React with React Router v6
- Login/Register pages
- Products display grid
- Responsive design
- Token management

✅ **Backend**
- Express.js server
- CORS enabled
- Environment variables (.env)
- Error handling
- API endpoints

## Environment Variables Reference

### Backend (.env)
```
BACKEND_PORT=5000              # Server port
DB_USER=postgres               # PostgreSQL username
DB_PASSWORD=your_password      # PostgreSQL password
DB_HOST=localhost              # Database host
DB_PORT=5432                   # Database port
DB_NAME=ecommerce_db          # Database name
JWT_SECRET=your_secret_key    # Secret for JWT signing
NODE_ENV=development           # Environment
```

## Next Steps

1. **Test all features** thoroughly
2. **Add error boundaries** in React for better error handling
3. **Implement search and filtering** for products
4. **Add a shopping cart** feature
5. **Implement payment processing**
6. **Deploy to production** (Heroku, AWS, Vercel, etc.)

## Support

If you encounter any issues:
1. Check the Common Issues section
2. Review the README.md for detailed documentation
3. Check console logs in browser DevTools and terminal
4. Ensure all prerequisites are installed correctly

Happy coding! 🚀
