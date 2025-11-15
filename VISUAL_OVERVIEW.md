# 📱 Visual Project Overview

## Application Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     USER BROWSER                             │
│                  http://localhost:3000                        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                ┌──────────┴──────────┐
                │                     │
         ┌──────▼────────┐   ┌───────▼──────────┐
         │   Login Page  │   │  Register Page   │
         └──────┬────────┘   └───────┬──────────┘
                │                     │
                └──────────┬──────────┘
                           │
                    ┌──────▼──────────┐
                    │   Products      │
                    │   Display       │
                    │   Grid          │
                    └──────┬──────────┘
                           │
        ┌──────────────────┴──────────────────┐
        │      HTTP/REST API Calls            │
        │    (with JWT in headers)             │
        └──────────────────┬──────────────────┘
                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
┌────────▼────────────────────┐  ┌─────────▼──────────────┐
│   Express Backend           │  │  FakeStore API         │
│   http://localhost:5000     │  │  (External Service)    │
│                             │  │                        │
│  ├─ /api/auth/register      │  │ GET /products          │
│  ├─ /api/auth/login         │  │ GET /products/:id      │
│  ├─ /api/products/all       │  │ GET /category/:cat     │
│  ├─ /api/products/:id       │  │                        │
│  └─ /api/products/category  │  └────────────────────────┘
│                             │
└────────┬────────────────────┘
         │
    ┌────▼────────────────────┐
    │  PostgreSQL Database    │
    │                         │
    │  ┌──────────────────┐   │
    │  │   users table    │   │
    │  ├─ id              │   │
    │  ├─ username        │   │
    │  ├─ email           │   │
    │  ├─ password        │   │
    │  └─ created_at      │   │
    │                     │   │
    │                     │   │
    └─────────────────────────┘
```

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   REGISTRATION FLOW                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  User Enters: username, email, password                      │
│       │                                                       │
│       ▼                                                       │
│  Frontend validates input                                    │
│       │                                                       │
│       ▼                                                       │
│  POST /api/auth/register                                     │
│       │                                                       │
│       ▼                                                       │
│  Backend checks if email exists                              │
│       │                                                       │
│       ├─ No: ▶ Hash password with bcryptjs                   │
│       │       │                                              │
│       │       ▼                                              │
│       │    Store user in PostgreSQL                          │
│       │       │                                              │
│       │       ▼                                              │
│       │    Return success message                            │
│       │                                                       │
│       └─ Yes: ▶ Return "User already exists"                │
│                                                               │
│  User redirected to Login page                               │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     LOGIN FLOW                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  User Enters: email, password                                │
│       │                                                       │
│       ▼                                                       │
│  Frontend validates input                                    │
│       │                                                       │
│       ▼                                                       │
│  POST /api/auth/login                                        │
│       │                                                       │
│       ▼                                                       │
│  Backend queries database for user                           │
│       │                                                       │
│       ├─ Found: ▶ Compare password with hash                 │
│       │          │                                           │
│       │          ├─ Match: ▶ Generate JWT token              │
│       │          │          │                                │
│       │          │          ▼                                │
│       │          │       Return token to frontend            │
│       │          │          │                                │
│       │          │          ▼                                │
│       │          │       Store token in localStorage         │
│       │          │          │                                │
│       │          │          ▼                                │
│       │          │       Redirect to Products page           │
│       │          │                                           │
│       │          └─ No Match: ▶ Return "Invalid password"   │
│       │                                                      │
│       └─ Not Found: ▶ Return "User not found"               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow - Product Display

```
┌──────────────────────────────────────────────────────────────┐
│                   PRODUCTS PAGE LOAD                          │
├──────────────────────────────────────────────────────────────┤
│                                                                │
│  User navigates to /products                                  │
│       │                                                        │
│       ▼                                                        │
│  React Router checks for token                                │
│       │                                                        │
│       ├─ Token found: ▶ Proceed                              │
│       │               │                                       │
│       │               ▼                                       │
│       │            Load Products component                    │
│       │               │                                       │
│       │               ▼                                       │
│       │            Fetch products from backend                │
│       │               │                                       │
│       │               ▼                                       │
│       │            GET /api/products/all                      │
│       │            (with JWT in header)                       │
│       │               │                                       │
│       │               ▼                                       │
│       │            Backend validates token                    │
│       │               │                                       │
│       │               ├─ Valid: ▶ Fetch from FakeStore       │
│       │               │          │                            │
│       │               │          ▼                            │
│       │               │       GET https://fakestoreapi...     │
│       │               │          │                            │
│       │               │          ▼                            │
│       │               │       Return product array            │
│       │               │          │                            │
│       │               │          ▼                            │
│       │               │       Store in state                  │
│       │               │          │                            │
│       │               │          ▼                            │
│       │               │       Render ProductCard for each     │
│       │               │                                       │
│       │               └─ Invalid: ▶ Return 401 Unauthorized  │
│       │                             │                        │
│       │                             ▼                        │
│       │                          Redirect to login            │
│       │                                                       │
│       └─ No token: ▶ Redirect to /login                     │
│                                                                │
│  Display Product Grid                                         │
│  - Product image                                              │
│  - Product title                                              │
│  - Description                                                │
│  - Price                                                      │
│  - Rating                                                     │
│                                                                │
└──────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App (Router)
│
├─ Route: /login
│  └─ Login Component
│     ├─ Input: email
│     ├─ Input: password
│     └─ Button: Login
│
├─ Route: /register
│  └─ Register Component
│     ├─ Input: username
│     ├─ Input: email
│     ├─ Input: password
│     └─ Button: Register
│
└─ Route: /products
   └─ Products Component
      ├─ Header
      │  ├─ Title: "Products"
      │  └─ Button: Logout
      │
      └─ Products Grid
         ├─ ProductCard
         │  ├─ Image
         │  ├─ Title
         │  ├─ Description
         │  └─ Footer
         │     ├─ Price
         │     └─ Rating
         │
         ├─ ProductCard
         ├─ ProductCard
         └─ ... (repeated for all products)
```

---

## File Dependencies

```
Frontend Dependencies:
┌─────────────────────────────────────────┐
│         App.js (Main)                   │
├─────────────────────────────────────────┤
│ Imports:                                │
│  - React Router (Routes, Route)         │
│  - Login.js                             │
│  - Register.js                          │
│  - Products.js                          │
└────────────┬────────────────────────────┘
             │
     ┌───────┴─────────┬──────────────┐
     │                 │              │
┌────▼──────┐  ┌──────▼────┐  ┌────▼────────┐
│ Login.js  │  │Register.js│  │Products.js  │
├───────────┤  ├───────────┤  ├─────────────┤
│ Uses:     │  │ Uses:     │  │ Uses:       │
│ - api.js  │  │ - api.js  │  │ - api.js    │
│ - router  │  │ - router  │  │ - router    │
│ - state   │  │ - state   │  │ - state     │
│ - Auth.css│  │ - Auth.css│  │ - Component │
└───────────┘  └───────────┘  │ - Products.css
                               └────┬────────┘
                                    │
                               ┌────▼─────────────┐
                               │ ProductCard.js  │
                               ├─────────────────┤
                               │ Receives:       │
                               │ - product prop  │
                               │ - ProductCard...|
                               │   Card.css      │
                               └─────────────────┘

Backend Dependencies:
┌──────────────────────────────────────┐
│      server.js (Main Entry)          │
├──────────────────────────────────────┤
│ Uses:                                │
│  - database.js (config)              │
│  - authRoutes.js                     │
│  - productRoutes.js                  │
│  - Express, CORS, etc.               │
└─────┬──────────────────┬─────────────┘
      │                  │
      │        ┌─────────┴──────────┐
      │        │                    │
  ┌───▼────────────┐  ┌───────────┬─────────┐
  │ authRoutes.js  │  │productRoutes.js     │
  ├────────────────┤  ├─────────────────────┤
  │ Imports:       │  │ Imports:            │
  │ - authController│ │ - productController│
  │ - router       │  │ - router            │
  │ - middleware   │  │ - middleware (JWT)  │
  └────┬───────────┘  └────┬────────────────┘
       │                   │
    ┌──▼────────────────────▼──┐
    │ authController.js        │
    │ productController.js     │
    ├──────────────────────────┤
    │ Use:                     │
    │ - database.js            │
    │ - bcryptjs               │
    │ - jsonwebtoken           │
    │ - axios                  │
    └────────────┬─────────────┘
                 │
         ┌───────▼────────┐
         │  database.js   │
         ├────────────────┤
         │ Connects to:   │
         │ PostgreSQL     │
         │ (via pg pkg)   │
         └────────────────┘
```

---

## Environment & Configuration

```
Frontend Config:
┌──────────────────────────────────────┐
│       Frontend Config Flow            │
├──────────────────────────────────────┤
│                                       │
│  .env (none needed, all hardcoded)   │
│       │                               │
│       ▼                               │
│  package.json                         │
│       │                               │
│       ├─ "proxy": "http://localhost"  │
│       │           ":5000"              │
│       │                               │
│       └─ Dependencies & scripts       │
│                                       │
│  src/services/api.js                 │
│       │                               │
│       ├─ API_BASE_URL                │
│       └─ Axios instance setup        │
│                                       │
└──────────────────────────────────────┘

Backend Config:
┌──────────────────────────────────────┐
│        Backend Config Flow             │
├──────────────────────────────────────┤
│                                       │
│  .env file (Critical!)                │
│  ├─ BACKEND_PORT=5000                 │
│  ├─ DB_USER=postgres                  │
│  ├─ DB_PASSWORD=***                   │
│  ├─ DB_HOST=localhost                 │
│  ├─ DB_PORT=5432                      │
│  ├─ DB_NAME=ecommerce_db              │
│  ├─ JWT_SECRET=***                    │
│  └─ NODE_ENV=development              │
│       │                               │
│       ▼                               │
│  server.js                            │
│       │                               │
│       ├─ dotenv.config()              │
│       ├─ Load env vars                │
│       ├─ Initialize DB                │
│       └─ Start server                 │
│                                       │
└──────────────────────────────────────┘
```

---

## Technology Stack Visualization

```
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND STACK                              │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  React 18 (UI Library)                                       │
│      │                                                        │
│      ├─ Components                                           │
│      │  ├─ Functional components                             │
│      │  ├─ Hooks (useState, useEffect)                       │
│      │  └─ JSX syntax                                        │
│      │                                                        │
│      ├─ React Router v6 (Navigation)                         │
│      │  ├─ BrowserRouter                                     │
│      │  ├─ Routes                                            │
│      │  └─ Navigate                                          │
│      │                                                        │
│      └─ Axios (HTTP Client)                                  │
│         ├─ Request interceptors                              │
│         ├─ Response handling                                 │
│         └─ Token management                                  │
│                                                               │
│  CSS3 (Styling)                                              │
│      ├─ Responsive design                                    │
│      ├─ Grid layout                                          │
│      └─ Flexbox                                              │
│                                                               │
│  LocalStorage (Session Management)                           │
│      ├─ Token storage                                        │
│      └─ User info storage                                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   BACKEND STACK                              │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Node.js (Runtime)                                           │
│      │                                                        │
│      └─ JavaScript on server                                 │
│                                                               │
│  Express.js (Web Framework)                                  │
│      ├─ Server setup                                         │
│      ├─ Routing                                              │
│      ├─ Middleware                                           │
│      └─ Request/Response handling                            │
│                                                               │
│  PostgreSQL (Database)                                       │
│      ├─ User data storage                                    │
│      ├─ ACID compliance                                      │
│      └─ SQL queries                                          │
│                                                               │
│  pg (PostgreSQL Client)                                      │
│      ├─ Connection pooling                                   │
│      ├─ Query execution                                      │
│      └─ Result handling                                      │
│                                                               │
│  Security Libraries                                          │
│      ├─ bcryptjs (Password hashing)                          │
│      ├─ jsonwebtoken (JWT tokens)                            │
│      └─ cors (Cross-origin)                                  │
│                                                               │
│  Utilities                                                   │
│      ├─ dotenv (Environment vars)                            │
│      ├─ axios (HTTP requests)                                │
│      └─ nodemon (Development reload)                         │
│                                                               │
│  External APIs                                               │
│      └─ FakeStore API (Product data)                         │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
Development:
┌──────────────────────────────────────────────────────────┐
│                    Local Machine                         │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │   Terminal 1: npm run dev (Backend)              │   │
│  │   Runs on http://localhost:5000                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │   Terminal 2: npm start (Frontend)               │   │
│  │   Runs on http://localhost:3000                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │   Terminal 3: PostgreSQL (brew services)         │   │
│  │   Runs on localhost:5432                         │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└──────────────────────────────────────────────────────────┘

Production:
┌──────────────────────────────────────────────────────────┐
│              Cloud Infrastructure                        │
│                                                           │
│  ┌────────────────────────────────┐                     │
│  │  Frontend (Vercel/Netlify)     │                     │
│  │  - React build                 │                     │
│  │  - Static files                │                     │
│  │  - CDN delivery                │                     │
│  └────────────┬───────────────────┘                     │
│               │                                          │
│               │ HTTPS API Calls                         │
│               │                                          │
│  ┌────────────▼───────────────────┐                     │
│  │  Backend (Heroku/AWS)          │                     │
│  │  - Express server              │                     │
│  │  - Docker container            │                     │
│  │  - Auto-scaling                │                     │
│  └────────────┬───────────────────┘                     │
│               │                                          │
│               │ SQL Queries                             │
│               │                                          │
│  ┌────────────▼───────────────────┐                     │
│  │  PostgreSQL (Heroku/AWS RDS)   │                     │
│  │  - Managed database            │                     │
│  │  - Automated backups           │                     │
│  │  - High availability           │                     │
│  └────────────────────────────────┘                     │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

---

**This visual overview shows the complete architecture and flow of your application!**
