# Installation Instructions

## Complete Setup for Full-Stack E-Commerce App

### Prerequisites Check
Make sure you have installed:
- Node.js: `node --version` (should be v14+)
- npm: `npm --version`
- PostgreSQL: `psql --version`

### Installation Steps

#### 1. Backend Installation

```bash
# Navigate to backend directory
cd backend

# Install all dependencies
npm install

# Create .env file (already provided as .env)
# OR if you need to customize:
cp .env.example .env
# Edit .env with your actual PostgreSQL credentials
```

**Backend Dependencies:**
- express: Web server framework
- pg: PostgreSQL client
- cors: Cross-origin resource sharing
- dotenv: Environment variables
- axios: HTTP client for FakeStore API
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- nodemon (dev): Auto-reload during development

#### 2. PostgreSQL Database Setup

```bash
# Method 1: Using psql
psql -U postgres
CREATE DATABASE ecommerce_db;
\q

# Method 2: Using createdb command
createdb ecommerce_db -U postgres
```

If you get password prompt, use your PostgreSQL password.

#### 3. Frontend Installation

```bash
# Navigate to frontend directory
cd ../frontend

# Install all dependencies
npm install
```

**Frontend Dependencies:**
- react: UI library
- react-dom: React DOM rendering
- react-router-dom: Client-side routing
- axios: HTTP client
- react-scripts: Build and development tools

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Output: Server is running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Output: Compiled successfully!
# Output: You can now view fullstack-ecommerce-frontend in the browser.
#         Local: http://localhost:3000
```

### Verify Everything Works

1. Open http://localhost:3000 in your browser
2. Register a new account
3. Login with your credentials
4. View products from FakeStore API
5. Logout to return to login page

### Troubleshooting

**npm install fails:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**PostgreSQL not found:**
```bash
# macOS
brew install postgresql
brew services start postgresql

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib
sudo service postgresql start
```

**Port 5000 in use:**
```bash
# Kill process using port 5000
lsof -i :5000
kill -9 <PID>
```

**Port 3000 in use:**
```bash
PORT=3001 npm start
```

### File Structure

```
ouc-day6/
├── backend/           # Node.js + Express + PostgreSQL
│   ├── config/        # Database configuration
│   ├── controllers/   # Business logic
│   ├── middleware/    # Authentication middleware
│   ├── routes/        # API routes
│   ├── .env           # Environment variables
│   └── server.js      # Main entry point
│
├── frontend/          # React application
│   ├── public/        # Static files
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── README.md          # Full documentation
└── QUICKSTART.md      # Quick reference guide
```

### Key Endpoints

**Authentication:**
- POST /api/auth/register
- POST /api/auth/login

**Products:**
- GET /api/products/all
- GET /api/products/:id
- GET /api/products/category/:category

**Health:**
- GET /api/health

### Important Notes

1. **JWT Secret**: Change the JWT_SECRET in .env for production
2. **Database Credentials**: Update DB_PASSWORD in .env with your PostgreSQL password
3. **CORS**: Enabled for localhost:3000 (modify in server.js for production)
4. **Port Numbers**: 
   - Backend: 5000 (change via BACKEND_PORT in .env)
   - Frontend: 3000 (change via PORT environment variable)

### Database Schema

The users table is auto-created when the backend starts:
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Next: Running the App

1. Follow the "Running the Application" section above
2. Open two terminals (one for backend, one for frontend)
3. Start backend first, then frontend
4. Navigate to http://localhost:3000

Ready to go! 🎉
