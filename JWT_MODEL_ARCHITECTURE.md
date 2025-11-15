# 📋 JWT Model-Based Architecture

## Overview
The authentication system has been updated to use a **Model-Based JWT approach**. This means user data is structured as a Model class with methods for handling authentication operations.

---

## Architecture Changes

### Before (Function-Based)
```
Raw database queries → Direct JWT payload → Token
```

### After (Model-Based)
```
User Model → Structured User Object → Payload via Model Methods → Token
```

---

## User Model Structure

### Location
`backend/models/User.js`

### Class: User
A structured representation of a user with methods for database operations and JWT generation.

#### Constructor
```javascript
new User(data)
// data: { id, username, email, password, created_at }
```

#### Static Methods (Database Operations)

**`User.create(username, email, password)`**
- Creates a new user in the database
- Automatically hashes the password
- Returns a new User instance
```javascript
const newUser = await User.create('john', 'john@example.com', 'password123');
```

**`User.findByEmail(email)`**
- Finds a user by email address
- Returns User instance or null
```javascript
const user = await User.findByEmail('john@example.com');
```

**`User.findById(id)`**
- Finds a user by ID
- Returns User instance or null
```javascript
const user = await User.findById(1);
```

#### Instance Methods

**`async verifyPassword(password)`**
- Compares plain text password with hashed password
- Returns boolean
```javascript
const isValid = await user.verifyPassword('password123');
```

**`toJWTPayload()`**
- Returns structured JWT payload with user data
- Includes timestamp (iat)
- Returns: `{ id, username, email, type, iat }`
```javascript
const payload = user.toJWTPayload();
// { id: 1, username: 'john', email: 'john@example.com', type: 'user', iat: 1234567890 }
```

**`toJSON()`**
- Returns safe user object (without password)
- Returns: `{ id, username, email, created_at }`
```javascript
const safeUser = user.toJSON();
// Suitable for sending in response
```

---

## JWT Payload Structure

### Encoded Token Contains:
```javascript
{
  "id": 1,
  "username": "john",
  "email": "john@example.com",
  "type": "user",
  "iat": 1763193980,
  "exp": 1763280380
}
```

### Payload Breakdown:
| Field | Type | Description |
|-------|------|-------------|
| `id` | number | User ID from database |
| `username` | string | User's username |
| `email` | string | User's email address |
| `type` | string | Token type: "user" |
| `iat` | number | Issued At (Unix timestamp) |
| `exp` | number | Expiration (Unix timestamp, 24h) |

---

## Updated Authentication Flow

### Registration
```
1. Receive { username, email, password }
2. Validate input
3. Check if email exists using User.findByEmail()
4. Create new user using User.create()
5. Return user.toJSON() (safe object)
```

### Login
```
1. Receive { email, password }
2. Find user using User.findByEmail()
3. Verify password using user.verifyPassword()
4. Generate JWT using user.toJWTPayload()
5. Sign token with JWT_SECRET
6. Return { token, user: user.toJSON() }
```

### Token Verification (Middleware)
```
1. Extract token from Authorization header
2. Verify signature using JWT_SECRET
3. Decode payload (contains all user info)
4. Attach to req.user for use in controllers
```

---

## Benefits of Model-Based Approach

✅ **Encapsulation**: User logic encapsulated in Model class
✅ **Reusability**: Methods can be reused across controllers
✅ **Maintainability**: Easy to add new user methods
✅ **Type Safety**: Consistent structure for user objects
✅ **Scalability**: Can easily extend with roles, permissions, etc.
✅ **Testing**: Models can be tested independently
✅ **Clean Code**: Separation of concerns (Model vs Controller)

---

## File Changes

### New Files
- ✅ `backend/models/User.js` - User Model class

### Modified Files
- ✅ `backend/controllers/authController.js` - Uses User model instead of direct queries
- ✅ `backend/middleware/authMiddleware.js` - Works with new JWT payload structure

---

## Example Usage

### In a Controller
```javascript
import User from '../models/User.js';

// Find user by email
const user = await User.findByEmail('hello@hi.com');

// Verify password
const isValid = await user.verifyPassword('password123');

// Get JWT payload
const payload = user.toJWTPayload();

// Get safe user object
const safeUser = user.toJSON();
```

### In Middleware
```javascript
// After token verification
const user = req.user;
// Contains: { id, username, email, type, iat, exp }

// Find full user data if needed
const fullUser = await User.findById(req.user.id);
```

---

## Token Validation Example

```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"hello@hi.com","password":"hello"}'

# Response:
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "hello@hi.com",
    "created_at": "2025-11-15T10:30:00Z"
  }
}
```

### Decode Token (using jwt.io or Node.js)
```javascript
import jwt from 'jsonwebtoken';

const decoded = jwt.decode('eyJhbGc...');
console.log(decoded);
// Output:
// {
//   id: 1,
//   username: 'testuser',
//   email: 'hello@hi.com',
//   type: 'user',
//   iat: 1763193980,
//   exp: 1763280380
// }
```

---

## Next Steps

✅ Model-based JWT implemented
✅ All auth endpoints use User model
✅ Token payload structured with model data

### To Extend:
1. Add new fields to User model
2. Add new static methods (e.g., `findAll()`, `update()`)
3. Add instance methods (e.g., `updateProfile()`, `changePassword()`)
4. Add roles/permissions to JWT payload
5. Create additional models (e.g., Product, Order)

---

**Status:** ✅ JWT Model-Based Architecture implemented successfully!
