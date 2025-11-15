# 🚀 Complete Setup & Deployment Guide

## Project Overview

You have a complete, production-ready full-stack e-commerce application with:
- **Frontend**: React with React Router
- **Backend**: Express.js with PostgreSQL
- **Authentication**: JWT with password hashing
- **API Integration**: FakeStore API for products
- **Database**: PostgreSQL for user management

---

## 📋 Pre-Installation Checklist

Ensure you have:
- [ ] Node.js v14+ (`node --version`)
- [ ] npm (`npm --version`)
- [ ] PostgreSQL installed (`psql --version`)
- [ ] PostgreSQL is running

---

## 🔧 Installation Steps

### Step 1: Install Backend Dependencies

```bash
# Navigate to backend
cd /Users/omkar.s/Code/ouc-day6/backend

# Install all packages
npm install
```

**What gets installed:**
- Express.js - Web server
- PostgreSQL client (pg)
- JWT & password hashing libraries
- CORS support
- Environment variable management

### Step 2: Configure Backend

```bash
# Backend .env is already created with default values
# Edit it with your PostgreSQL credentials:
cat .env

# Should contain:
# BACKEND_PORT=5000
# DB_USER=postgres
# DB_PASSWORD=your_password_here
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=ecommerce_db
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# NODE_ENV=development
```

### Step 3: Create PostgreSQL Database

**Option A: Using createdb command**
```bash
createdb ecommerce_db -U postgres
```

**Option B: Using psql**
```bash
psql -U postgres -c "CREATE DATABASE ecommerce_db;"
```

**Option C: Interactive psql**
```bash
psql -U postgres
# Type password when prompted
CREATE DATABASE ecommerce_db;
\q
```

### Step 4: Install Frontend Dependencies

```bash
# Navigate to frontend
cd /Users/omkar.s/Code/ouc-day6/frontend

# Install all packages
npm install
```

**What gets installed:**
- React 18
- React Router v6
- Axios for API calls
- Create React App tools

---

## ▶️ Running the Application

### Terminal 1: Start Backend Server

```bash
cd /Users/omkar.s/Code/ouc-day6/backend
npm run dev
```

**Expected output:**
```
Server is running on http://localhost:5000
```

### Terminal 2: Start Frontend Server

```bash
cd /Users/omkar.s/Code/ouc-day6/frontend
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view fullstack-ecommerce-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

---

## ✅ Testing the Application

### Test 1: Health Check
```bash
# Terminal 3 (or after one server is running)
curl http://localhost:5000/api/health
# Expected: {"message":"Backend is running"}
```

### Test 2: User Registration
1. Open http://localhost:3000
2. Click "Register here"
3. Enter:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `Test123!`
4. Click "Register"
5. Should be redirected to login

### Test 3: User Login
1. Enter email: `test@example.com`
2. Enter password: `Test123!`
3. Click "Login"
4. Should see products page

### Test 4: View Products
1. After login, see product grid
2. Products fetched from FakeStore API
3. Can scroll and view all products
4. Each product shows: image, title, description, price, rating

### Test 5: Logout
1. Click "Logout" button
2. Redirected back to login page
3. Session cleared

---

## 📊 Architecture Overview

```
User Browser (http://localhost:3000)
         |
         | HTTP/REST
         ▼
React Frontend (React Router)
    ├── Login Page
    ├── Register Page
    └── Products Page
         |
         | Axios API Calls
         | (JWT in headers)
         ▼
Express Backend (http://localhost:5000)
    ├── Auth Routes
    │   ├── POST /api/auth/register
    │   └── POST /api/auth/login
    └── Product Routes
        ├── GET /api/products/all
        ├── GET /api/products/:id
        └── GET /api/products/category/:category
         |
         | Database Query
         | FakeStore API Call
         ▼
    PostgreSQL Database
         └── Users Table
    
    External API
         └── https://fakestoreapi.com/products
```

---

## 🔐 Authentication Flow

```
1. User Registration
   ├── User submits username, email, password
   ├── Backend validates input
   ├── Password hashed with bcryptjs
   ├── User stored in PostgreSQL
   └── User redirected to login

2. User Login
   ├── User submits email, password
   ├── Backend queries database
   ├── Password compared with hash
   ├── JWT token generated
   ├── Token returned to frontend
   └── Token stored in localStorage

3. Protected Requests
   ├── Frontend includes token in Authorization header
   ├── Backend middleware verifies token
   ├── Request processed if valid
   └── Error if invalid/expired
```

---

## 📁 File Structure Explained

### Backend Structure
```
backend/
├── server.js              # Entry point - starts Express server
├── package.json           # Dependencies and scripts
├── .env                   # Configuration (credentials, secrets)
├── initDb.js              # Database setup script
│
├── config/
│   └── database.js        # PostgreSQL connection setup
│
├── controllers/           # Business logic
│   ├── authController.js  # Register/login logic
│   └── productController.js # Product API calls
│
├── routes/                # API endpoints
│   ├── authRoutes.js      # /api/auth/* endpoints
│   └── productRoutes.js   # /api/products/* endpoints
│
└── middleware/
    └── authMiddleware.js  # JWT token verification
```

### Frontend Structure
```
frontend/
├── package.json           # Dependencies and scripts
├── public/
│   └── index.html         # Main HTML file
│
└── src/
    ├── index.js           # React entry point
    ├── App.js             # Main component with routing
    ├── index.css          # Global styles
    │
    ├── pages/             # Page components
    │   ├── Login.js       # Login page
    │   ├── Register.js    # Registration page
    │   └── Products.js    # Products display page
    │
    ├── components/        # Reusable components
    │   └── ProductCard.js # Product display component
    │
    ├── services/          # API client
    │   └── api.js         # Axios configuration & API calls
    │
    └── styles/            # CSS files
        ├── Auth.css       # Login/Register styles
        ├── Products.css   # Products page styles
        ├── ProductCard.css # Product card styles
        └── index.css      # Global styles
```

---

## 🛠️ Customization Guide

### Change Backend Port
Edit `backend/.env`:
```
BACKEND_PORT=5001  # Change from 5000 to 5001
```

### Change Database Credentials
Edit `backend/.env`:
```
DB_USER=myuser
DB_PASSWORD=mypassword
DB_HOST=myhost
DB_NAME=mydatabase
```

### Change JWT Secret
Edit `backend/.env`:
```
JWT_SECRET=my_new_secret_key_that_is_very_long_and_random
```

### Customize Frontend Port
```bash
PORT=3001 npm start  # Run on port 3001 instead of 3000
```

### Add More Product Categories
The FakeStore API supports these categories:
- `electronics`
- `jewelery`
- `men's clothing`
- `women's clothing`

Add filters in `frontend/src/pages/Products.js`

---

## 🧪 API Testing Examples

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login (save the token)
TOKEN=$(curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# Get all products
curl http://localhost:5000/api/products/all

# Get product by ID
curl http://localhost:5000/api/products/1

# Get products by category
curl http://localhost:5000/api/products/category/electronics

# Protected endpoint (with token)
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/products/all
```

### Using Postman

1. Create new request
2. Set method to GET/POST
3. Enter URL: `http://localhost:5000/api/...`
4. Add headers for POST requests:
   ```
   Content-Type: application/json
   ```
5. Add JSON body for POST requests
6. For protected routes, add Authorization header:
   ```
   Authorization: Bearer <your_token>
   ```

---

## 🚨 Troubleshooting

### Issue: Database Connection Failed

**Solution:**
```bash
# Check if PostgreSQL is running
psql -U postgres -d postgres

# If not, start it
# macOS: brew services start postgresql
# Linux: sudo service postgresql start

# Check .env file has correct credentials
cat backend/.env

# Create database if missing
createdb ecommerce_db -U postgres
```

### Issue: Port Already in Use

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change port in .env
```

### Issue: npm install fails

**Solution:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS Error in Console

**Solution:**
- CORS is already enabled in `backend/server.js`
- Ensure backend is running
- Frontend uses `http://localhost:5000` correctly

### Issue: Can't Login - Wrong Credentials

**Solution:**
```bash
# Check users table
psql -U postgres -d ecommerce_db
SELECT * FROM users;

# Password is hashed, can't see it
# Make sure you registered first
```

---

## 📈 Database Operations

### View All Users
```bash
psql -U postgres -d ecommerce_db
SELECT id, username, email, created_at FROM users;
```

### Delete All Users
```sql
DELETE FROM users;
TRUNCATE users RESTART IDENTITY;
```

### Reset Database
```bash
# Drop and recreate
dropdb ecommerce_db -U postgres
createdb ecommerce_db -U postgres
```

---

## 🌐 Deploying to Production

### Backend Deployment (Heroku)

```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set BACKEND_PORT=5000 -a your-app-name
heroku config:set DB_USER=user -a your-app-name
heroku config:set DB_PASSWORD=password -a your-app-name
# ... set other variables

# Deploy
git push heroku main

# View logs
heroku logs --tail -a your-app-name
```

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Update API URL in src/services/api.js to production backend
```

---

## 📚 Documentation Files in Project

1. **README.md** - Complete project documentation
2. **QUICKSTART.md** - Quick reference guide
3. **INSTALLATION.md** - Step-by-step setup
4. **PROJECT_SUMMARY.md** - Project overview
5. **COMMANDS.md** - Useful commands reference
6. **SETUP_DEPLOYMENT.md** - This file (you are here)

---

## ✨ Key Features Recap

✅ Complete user authentication system
✅ Secure password hashing (bcryptjs)
✅ JWT token-based authorization
✅ PostgreSQL database integration
✅ RESTful API design
✅ FakeStore API integration
✅ Responsive React UI
✅ React Router navigation
✅ Error handling throughout
✅ Environment variable management
✅ CORS enabled
✅ Production-ready code structure

---

## 🎯 Next Steps After Setup

1. Test all features thoroughly
2. Customize styling to match your brand
3. Add more features:
   - Shopping cart
   - Product search and filtering
   - User profile page
   - Order management
   - Payment processing
4. Set up proper environment variables for production
5. Deploy to production server
6. Monitor performance and logs

---

## 📞 Support & Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **Express.js**: https://expressjs.com/
- **React Docs**: https://react.dev
- **PostgreSQL**: https://www.postgresql.org/docs/
- **JWT**: https://jwt.io/

---

**Your application is ready! 🎉**

Start with the installation steps and follow through. Good luck! 🚀
