# E-Commerce Application - Full Stack

A complete full-stack e-commerce application with user authentication and product display from FakeStore API.

## Project Structure

```
.
├── backend/                 # Node.js/Express backend
│   ├── config/
│   │   └── database.js     # PostgreSQL connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env.example        # Environment variables template
│   ├── package.json
│   ├── server.js           # Main server file
│   └── initDb.js          # Database initialization
├── frontend/               # React frontend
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
│   │   │   └── api.js      # API client configuration
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Products.css
│   │   │   ├── ProductCard.css
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── package.json            # Root workspace configuration
```

## Features

- ✅ User Authentication (Register/Login)
- ✅ PostgreSQL Database Integration
- ✅ JWT Token-based Authentication
- ✅ Password Hashing with bcryptjs
- ✅ FakeStore API Integration
- ✅ Responsive Product Display
- ✅ React Router DOM Navigation
- ✅ CORS Enabled
- ✅ Environment Variables Support

## Prerequisites

- Node.js (v14+)
- npm or yarn
- PostgreSQL Database
- Git

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Update .env with your PostgreSQL credentials
# DB_USER=your_username
# DB_PASSWORD=your_password
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=ecommerce_db
# JWT_SECRET=your_secret_key
```

### 2. PostgreSQL Database Setup

```bash
# Create the database
createdb ecommerce_db

# Initialize tables (the app will auto-create on startup)
# Or manually run:
# psql -U your_username -d ecommerce_db
# Then paste the SQL from initDb.js
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Start Backend

```bash
cd backend
npm install
npm run dev  # Uses nodemon for development
# or
npm start    # Regular start
```

The backend will run on `http://localhost:5000`

### Start Frontend

In a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
  - Body: `{ username, email, password }`
  
- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: JWT token

### Product Endpoints

- `GET /api/products/all` - Get all products
  
- `GET /api/products/:id` - Get product by ID
  
- `GET /api/products/category/:category` - Get products by category

### Health Check

- `GET /api/health` - Check if backend is running

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

### Backend (.env)

```
BACKEND_PORT=5000
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Available Scripts

### Backend

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from create-react-app

## Technologies Used

### Backend
- Express.js - Web framework
- PostgreSQL - Database
- pg - PostgreSQL client
- dotenv - Environment variables
- cors - Cross-Origin Resource Sharing
- jsonwebtoken - JWT authentication
- bcryptjs - Password hashing
- axios - HTTP client
- nodemon - Development tool

### Frontend
- React 18 - UI library
- React Router DOM v6 - Navigation
- Axios - HTTP client
- CSS3 - Styling

## Authentication Flow

1. User registers with username, email, and password
2. Password is hashed using bcryptjs
3. User data is stored in PostgreSQL
4. User logs in with email and password
5. Backend validates credentials and issues JWT token
6. Frontend stores token in localStorage
7. Token is sent with each API request (Authorization header)
8. Protected routes check for valid token

## Error Handling

- Validation errors are returned with appropriate HTTP status codes
- All endpoints have error handling middleware
- Database connection errors are logged
- API errors from FakeStore API are handled gracefully

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check .env file credentials
- Verify database exists

### CORS Error
- Backend CORS middleware is enabled
- Frontend proxy is configured in package.json
- Check API_BASE_URL in frontend/src/services/api.js

### Port Already in Use
- Change BACKEND_PORT in .env
- Change frontend port: `PORT=3001 npm start`

## Future Enhancements

- [ ] Add product search and filtering
- [ ] Implement shopping cart
- [ ] Add order management
- [ ] User profile page
- [ ] Product reviews and ratings
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Email notifications

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
