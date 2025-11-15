# 🚀 QUICK START GUIDE

## Current Status
```
✅ Backend: http://localhost:5001 (RUNNING)
✅ Frontend: http://localhost:3000 (RUNNING)
✅ Database: 10.75.151.100 (CONNECTED)
✅ JWT Auth: CONFIGURED
```

---

## 🎯 To Login & Test

### Step 1: Open App
```
http://localhost:3000
```

### Step 2: Enter Credentials
Use any valid email/password from the **users_team4** table in the **nirmaan_trg** database.

Example:
```
Email:    your_email@example.com
Password: your_password_from_database
```

### Step 3: Browse Products
After login, view FakeStore API products and logout.

---

## 🔧 Database Details

| Property | Value |
|----------|-------|
| Host | 10.75.151.100 |
| Port | 5432 |
| Database | nirmaan_trg |
| Schema | nirmaan_test01 |
| Table | users_team4 |
| User | nirmaan_test |
| Columns | email, password (+ others) |

---

## 📊 What Was Done

### Configuration (`.env`)
```
✅ Database host set to 10.75.151.100
✅ Database credentials updated
✅ JWT secret set to production value
✅ Table name set to users_team4
```

### Code Changes
```
✅ User Model updated to use users_team4
✅ Hardcoded test user removed
✅ Login uses database only
✅ Password hashing with bcryptjs
```

### Servers
```
✅ Backend running (Node.js)
✅ Frontend running (React)
✅ Both connected to each other
```

---

## 🔐 How Authentication Works

```
User Login
    ↓
Query: SELECT * FROM users_team4 WHERE email = ?
    ↓
Found? → Verify password with bcryptjs
    ↓
Valid? → Generate JWT token
    ↓
Return token to frontend
    ↓
Frontend stores in localStorage
    ↓
All API requests include token
```

---

## ✅ Verification

### Test API Login
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your_email@example.com",
    "password": "your_password"
  }'
```

### Check Database
```bash
psql -h 10.75.151.100 -U nirmaan_test -d nirmaan_trg
SELECT COUNT(*) FROM nirmaan_test01.users_team4;
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/.env` | Database credentials |
| `backend/models/User.js` | User database model |
| `backend/controllers/authController.js` | Login logic |
| `frontend/src/services/api.js` | HTTP client (port 5001) |

---

## 🎯 Features Working

✅ User login with database validation
✅ Password hashing with bcryptjs
✅ JWT token generation (24h expiry)
✅ Token stored in localStorage
✅ Protected API routes
✅ Product display from FakeStore API
✅ User logout

---

## ⚠️ Important

- Passwords must exist in **users_team4** table
- Database is at **10.75.151.100** (production)
- JWT secret is in `.env` file
- Hardcoded test user has been **removed**

---

## 📞 Troubleshooting

**Login failing?**
→ Check if email exists in users_team4 table

**Can't connect to database?**
→ Verify 10.75.151.100 is reachable

**Token not working?**
→ Clear localStorage and hard refresh (Cmd+Shift+R)

---

## 🚀 Ready to Go!

Open http://localhost:3000 and login with your database credentials!

**Status:** ✅ READY FOR PRODUCTION USE
