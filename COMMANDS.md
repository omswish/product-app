# Helpful Commands Reference

## Setup Commands

### First Time Setup
```bash
# Install all dependencies
cd backend && npm install
cd ../frontend && npm install

# Create database
createdb ecommerce_db -U postgres

# Or using psql
psql -U postgres -c "CREATE DATABASE ecommerce_db;"
```

---

## Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
The backend will be running on `http://localhost:5000`

### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```
The frontend will open automatically on `http://localhost:3000`

---

## Database Commands

### Connect to Database
```bash
psql -U postgres -d ecommerce_db
```

### View Users Table
```sql
SELECT * FROM users;
```

### Drop Database (if needed)
```bash
dropdb ecommerce_db -U postgres
```

### Create Fresh Database
```bash
dropdb ecommerce_db -U postgres
createdb ecommerce_db -U postgres
```

---

## API Testing Commands

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Products
```bash
curl http://localhost:5000/api/products/all | json_pp
```

### Get Single Product
```bash
curl http://localhost:5000/api/products/1 | json_pp
```

### Get Products by Category
```bash
curl http://localhost:5000/api/products/category/electronics | json_pp
```

### Health Check
```bash
curl http://localhost:5000/api/health | json_pp
```

---

## Development Commands

### Backend
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### Frontend
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from create-react-app
npm run eject
```

---

## Troubleshooting Commands

### Check if Port is in Use
```bash
# Check port 5000
lsof -i :5000

# Check port 3000
lsof -i :3000

# Kill process on port 5000
kill -9 <PID>
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Check PostgreSQL Status
```bash
# macOS
brew services list

# Linux
sudo service postgresql status

# Start PostgreSQL (macOS)
brew services start postgresql

# Start PostgreSQL (Linux)
sudo service postgresql start
```

### View PostgreSQL Logs
```bash
# macOS
tail -f /usr/local/var/log/postgres.log

# Linux
sudo tail -f /var/log/postgresql/postgresql.log
```

---

## Production Setup

### Build Frontend
```bash
cd frontend
npm run build
```
Creates optimized build in `frontend/build/`

### Environment Variables for Production
```bash
# backend/.env
NODE_ENV=production
BACKEND_PORT=5000
DB_HOST=your_prod_host
DB_USER=prod_user
DB_PASSWORD=prod_password
DB_NAME=prod_database
JWT_SECRET=your_production_secret_key
```

---

## Environment Variables

### Backend .env
```
BACKEND_PORT=5000
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Frontend Configuration
Frontend uses `http://localhost:5000` as proxy (configured in package.json)

---

## Useful npm Packages Info

### Backend Packages
- **express** - Web framework
- **pg** - PostgreSQL client
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **axios** - HTTP client
- **nodemon** - Development auto-reload

### Frontend Packages
- **react** - UI framework
- **react-router-dom** - Routing
- **axios** - HTTP client
- **react-scripts** - Build tools

---

## Git Commands

### Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Full-stack e-commerce app"
```

### Useful Git Commands
```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Description"

# Push to remote
git push origin main
```

---

## Directory Navigation

```bash
# Navigate to project root
cd /Users/omkar.s/Code/ouc-day6

# Navigate to backend
cd backend

# Navigate to frontend
cd ../frontend

# Go back to root
cd ..
```

---

## Quick Reference

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Start backend | `cd backend && npm run dev` |
| Start frontend | `cd frontend && npm start` |
| Create DB | `createdb ecommerce_db` |
| Connect to DB | `psql -U postgres -d ecommerce_db` |
| View users | `SELECT * FROM users;` |
| Test API | `curl http://localhost:5000/api/health` |
| Build frontend | `cd frontend && npm run build` |

---

## Support

For more detailed information, see:
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick start guide
- `INSTALLATION.md` - Setup instructions
- `PROJECT_SUMMARY.md` - Project overview
