# 🧪 TEST CREDENTIALS

## ✅ Hardcoded Test User Added

A hardcoded test user has been added to the backend for development/testing purposes.

### Login Credentials

```
Email:    hello@hi.com
Password: hello
```

---

## 🚀 HOW TO TEST

### 1. Make Sure Both Servers Are Running

**Backend:**
```bash
cd /Users/omkar.s/Code/ouc-day6/backend
npx nodemon server.js
# Should show: Server is running on http://localhost:5001
```

**Frontend:**
```bash
cd /Users/omkar.s/Code/ouc-day6/frontend
npm start
# Should show: Compiled successfully!
```

### 2. Open Browser
- Go to: **http://localhost:3000**

### 3. Login with Test Credentials
1. You should see the **Login** page
2. Enter email: `hello@hi.com`
3. Enter password: `hello`
4. Click **Login**
5. You should be redirected to the **Products** page

### 4. View Products
- See the product grid with items from FakeStore API
- Each product shows: image, title, description, price, rating

### 5. Test Logout
- Click **Logout** button
- Should return to Login page

---

## 📝 HOW IT WORKS

The backend now:
1. Checks if login is `hello@hi.com` and `hello`
2. If yes → instantly generates JWT token and logs in
3. If no → tries to query the database
4. If database is down → rejects login

This allows you to test the entire app flow without needing PostgreSQL!

---

## 🔍 TECHNICAL DETAILS

**File Modified:** `backend/controllers/authController.js`

**What Changed:**
- Added hardcoded test user check
- User is checked BEFORE database query
- Generates valid JWT token
- Returns user object in same format as database users

**Sample Test User:**
- ID: 1
- Username: testuser
- Email: hello@hi.com
- Password: hello

---

## ✅ WHAT YOU CAN NOW TEST

✅ Login screen
✅ Form submission
✅ Token generation
✅ Protected routes
✅ Product display
✅ Navigation
✅ Logout functionality
✅ Error handling
✅ Responsive design

---

## ⚠️ IMPORTANT NOTES

- This is a **test user only** - for development
- Remove this hardcoded user before production!
- The hardcoded user works **even without a database**
- New user registration still requires database
- Once database is set up, both hardcoded and DB users will work

---

## 🎯 NEXT STEPS

1. **Test Now:**
   - Open http://localhost:3000
   - Login with hello@hi.com / hello
   - Browse products
   - Test logout

2. **When Ready:**
   - Set up PostgreSQL database
   - Create real users via registration
   - Remove hardcoded user

3. **Production:**
   - Delete the hardcoded user code
   - Only use real database users

---

## 🧪 API TEST

You can also test the login API directly:

```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "hello@hi.com",
    "password": "hello"
  }'
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "hello@hi.com"
  }
}
```

---

## 📚 FILES MODIFIED

- ✅ `backend/controllers/authController.js` - Added hardcoded user check

---

**Now you can test the entire application without a database! 🎉**
