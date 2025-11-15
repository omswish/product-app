# 📋 Installation Checklist

Use this checklist to track your installation progress.

---

## ✅ Pre-Installation Phase

- [ ] Node.js v14+ installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] PostgreSQL installed: `psql --version`
- [ ] PostgreSQL service is running
- [ ] Code editor (VS Code) ready
- [ ] Terminal/command line ready

---

## ✅ Backend Installation Phase

- [ ] Navigated to `/Users/omkar.s/Code/ouc-day6/backend`
- [ ] Ran `npm install` successfully
- [ ] Reviewed `.env` file
- [ ] Updated `.env` with PostgreSQL password (if needed)
- [ ] Created `.env.example` backup
- [ ] Verified `package.json` has all dependencies

**Check these files exist:**
- [ ] `server.js`
- [ ] `config/database.js`
- [ ] `controllers/authController.js`
- [ ] `controllers/productController.js`
- [ ] `routes/authRoutes.js`
- [ ] `routes/productRoutes.js`
- [ ] `middleware/authMiddleware.js`
- [ ] `package.json`
- [ ] `.env`

---

## ✅ Database Setup Phase

- [ ] Created database: `createdb ecommerce_db -U postgres`
- [ ] Verified database exists: `psql -l | grep ecommerce_db`
- [ ] Database is accessible

**Verification:**
```bash
psql -U postgres -d ecommerce_db -c "\dt"
# Should show: "Did not find any relations"
# (Tables will be created when backend starts)
```

---

## ✅ Frontend Installation Phase

- [ ] Navigated to `/Users/omkar.s/Code/ouc-day6/frontend`
- [ ] Ran `npm install` successfully
- [ ] Reviewed `package.json`
- [ ] Verified all dependencies installed

**Check these folders/files exist:**
- [ ] `public/index.html`
- [ ] `src/App.js`
- [ ] `src/pages/Login.js`
- [ ] `src/pages/Register.js`
- [ ] `src/pages/Products.js`
- [ ] `src/components/ProductCard.js`
- [ ] `src/services/api.js`
- [ ] `src/styles/` folder
- [ ] `package.json`

---

## ✅ Running Backend Phase

- [ ] Opened Terminal 1
- [ ] Navigated to `backend/` directory
- [ ] Ran `npm run dev`
- [ ] Server started successfully
- [ ] Console shows: `Server is running on http://localhost:5000`
- [ ] No error messages

**Verification:**
```bash
# In another terminal
curl http://localhost:5000/api/health
# Should return: {"message":"Backend is running"}
```

---

## ✅ Running Frontend Phase

- [ ] Opened Terminal 2
- [ ] Navigated to `frontend/` directory
- [ ] Ran `npm start`
- [ ] Frontend compiled successfully
- [ ] Browser opened automatically to `http://localhost:3000`
- [ ] No error messages in terminal or browser console

**Verification:**
- [ ] Login page is visible
- [ ] No CORS errors in browser console
- [ ] No network errors in browser DevTools

---

## ✅ Testing Registration Phase

- [ ] Opened `http://localhost:3000`
- [ ] Clicked "Register here" link
- [ ] Filled registration form:
  - [ ] Username: `testuser`
  - [ ] Email: `test@example.com`
  - [ ] Password: `test123`
- [ ] Clicked "Register" button
- [ ] No errors occurred
- [ ] Redirected to login page

**Verification:**
```bash
# Check database for user
psql -U postgres -d ecommerce_db -c "SELECT * FROM users;"
# Should show your registered user
```

---

## ✅ Testing Login Phase

- [ ] On login page
- [ ] Entered email: `test@example.com`
- [ ] Entered password: `test123`
- [ ] Clicked "Login" button
- [ ] Login successful
- [ ] Redirected to Products page
- [ ] No error messages

**Verification:**
- [ ] URL changed to `/products`
- [ ] Products page loaded
- [ ] No 401/403 errors

---

## ✅ Testing Products Display Phase

- [ ] Products page loaded successfully
- [ ] Product grid is visible
- [ ] Multiple product cards displayed
- [ ] Each card shows:
  - [ ] Product image
  - [ ] Product title
  - [ ] Product description
  - [ ] Product price
  - [ ] Product rating
- [ ] Products are from FakeStore API

**Verification:**
```bash
# Test API endpoint directly
curl http://localhost:5000/api/products/all
# Should return array of products
```

---

## ✅ Testing Logout Phase

- [ ] On Products page
- [ ] Clicked "Logout" button
- [ ] Session cleared
- [ ] Redirected to login page
- [ ] Token removed from localStorage

**Verification:**
```bash
# Check localStorage
# Open browser DevTools → Application → LocalStorage
# Should NOT see 'token' or 'user' keys
```

---

## ✅ API Endpoints Testing Phase

Test all endpoints to ensure backend is working:

**Registration Endpoint:**
- [ ] POST `/api/auth/register` - Works
- [ ] Returns user object on success
- [ ] Returns error on duplicate email

**Login Endpoint:**
- [ ] POST `/api/auth/login` - Works
- [ ] Returns JWT token on success
- [ ] Returns error on invalid credentials

**Products Endpoints:**
- [ ] GET `/api/products/all` - Works
- [ ] GET `/api/products/1` - Works
- [ ] GET `/api/products/category/electronics` - Works

**Health Endpoint:**
- [ ] GET `/api/health` - Works

---

## ✅ Browser Console Check Phase

- [ ] Opened browser DevTools (F12 or Cmd+Option+I)
- [ ] No CORS errors
- [ ] No 404 errors
- [ ] No unhandled promise rejections
- [ ] No JavaScript syntax errors
- [ ] No network errors

---

## ✅ Documentation Review Phase

- [ ] Read `START_HERE.txt`
- [ ] Read `INDEX.md`
- [ ] Read `PROJECT_SUMMARY.md`
- [ ] Skimmed `INSTALLATION.md`
- [ ] Bookmarked `COMMANDS.md` for reference

---

## ✅ Configuration Verification Phase

**Backend Configuration:**
- [ ] `backend/.env` file exists
- [ ] `BACKEND_PORT` is set to 5000
- [ ] `DB_USER` is set to `postgres`
- [ ] `DB_PASSWORD` matches your PostgreSQL password
- [ ] `DB_HOST` is set to `localhost`
- [ ] `DB_PORT` is set to 5432
- [ ] `DB_NAME` is set to `ecommerce_db`
- [ ] `JWT_SECRET` is set to a value

**Frontend Configuration:**
- [ ] `frontend/package.json` proxy is set to `http://localhost:5000`
- [ ] `frontend/src/services/api.js` uses correct API URL

---

## ✅ Troubleshooting Phase

If any issues occurred:
- [ ] Checked INSTALLATION.md for solutions
- [ ] Checked QUICKSTART.md troubleshooting section
- [ ] Checked SETUP_DEPLOYMENT.md troubleshooting section
- [ ] Cleared npm cache if needed: `npm cache clean --force`
- [ ] Deleted node_modules and reinstalled if needed
- [ ] Checked PostgreSQL is running
- [ ] Checked ports 5000 and 3000 are available

---

## ✅ Final Verification Phase

All systems operational:
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] PostgreSQL database connected
- [ ] Can register new users
- [ ] Can login with credentials
- [ ] Can view products
- [ ] Can logout

---

## 🎉 Success Checklist

If all above items are checked ✅, you have successfully:

✅ Installed all dependencies
✅ Set up PostgreSQL database
✅ Started backend server
✅ Started frontend application
✅ Tested user registration
✅ Tested user login
✅ Tested product display
✅ Tested logout
✅ Verified API endpoints
✅ Checked browser console for errors
✅ Verified configuration
✅ Completed troubleshooting

---

## 🚀 Next Steps After Completion

1. **Explore the Code**
   - [ ] Review backend structure
   - [ ] Review frontend components
   - [ ] Understand data flow

2. **Customize**
   - [ ] Change colors/styles
   - [ ] Add features
   - [ ] Modify functionality

3. **Deploy**
   - [ ] Deploy backend to production
   - [ ] Deploy frontend to production
   - [ ] Set up production database

4. **Enhance**
   - [ ] Add shopping cart
   - [ ] Add product search
   - [ ] Add user profile
   - [ ] Add payment processing

---

## 📞 Support Resources

If you need help:
1. Check `INSTALLATION.md` - Common Issues section
2. Check `QUICKSTART.md` - Troubleshooting section
3. Check `COMMANDS.md` - For useful commands
4. Check `README.md` - For complete documentation
5. Check `SETUP_DEPLOYMENT.md` - For advanced topics

---

## 💾 Important Files to Keep

Make backups of these important files:
- [ ] `.env` - Contains sensitive configuration
- [ ] Database schema scripts
- [ ] Production deployment configs

---

## ✅ Completion Date

Mark your completion date:

**Installation Started:** ________________
**Installation Completed:** ________________
**Testing Completed:** ________________

---

**Congratulations! Your full-stack application is installed and ready to use! 🎉**

For more information, refer to the documentation files in the root directory.

Happy Coding! 🚀
