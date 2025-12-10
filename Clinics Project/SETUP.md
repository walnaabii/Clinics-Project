# Quick Setup Guide

## Step 1: Install Node.js
If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

## Step 2: Install Dependencies
Open a terminal in the `Clinics Project` folder and run:
```bash
npm install
```

This will install:
- express (web server)
- sqlite3 (database)
- bcrypt (password hashing)
- jsonwebtoken (authentication)
- cors (cross-origin requests)

## Step 3: Start the Server
```bash
npm start
```

You should see:
```
Connected to SQLite database.
Users table ready.
Clinics table ready.
User favorites table ready.
Server running on http://localhost:3000
```

## Step 4: Open the Website
1. Open `index.html` in your browser, OR
2. Navigate to `http://localhost:3000` in your browser

## Step 5: Test Registration
1. Click "Register" in the navigation
2. Fill in your details
3. Submit the form
4. You should be redirected to the login page

## Step 6: Test Login
1. Use the credentials you just registered
2. Login should redirect you to the homepage
3. You should see "Welcome, [Your Name]" in the navigation

## Troubleshooting

### "Cannot find module" error
Run `npm install` again to ensure all dependencies are installed.

### Port 3000 already in use
Edit `server/server.js` and change `const PORT = 3000;` to a different port (e.g., 3001).

### Database errors
Make sure the `server/` folder has write permissions. The database file will be created automatically.

### CORS errors
Make sure the server is running before opening the HTML files. The API needs to be accessible at `http://localhost:3000/api`.

## Next Steps
- The database is automatically created and seeded with sample clinic data
- You can now register users and they will be stored in SQLite
- Passwords are securely hashed using bcrypt
- All authentication uses JWT tokens

