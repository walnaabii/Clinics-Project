# Quick Start Guide - How to Open ClinicHub Project

## Method 1: Using Command Line (Recommended)

### Step 1: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac/Linux**: Open Terminal app

### Step 2: Navigate to Project Folder
```bash
cd "C:\Users\wsm360\Documents\Clinics Project\Clinics Project"
```

Or if you're already in the parent folder:
```bash
cd "Clinics Project"
```

### Step 3: Install Dependencies (First Time Only)
```bash
npm install
```

Wait for installation to complete. This may take 1-2 minutes.

### Step 4: Start the Server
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

**Keep this terminal window open!** The server must stay running.

### Step 5: Open in Browser
Open your web browser and go to:
```
http://localhost:3000
```

Or simply open the `index.html` file directly in your browser.

---

## Method 2: Using VS Code (If You Have It)

1. Open VS Code
2. File → Open Folder → Select `Clinics Project` folder
3. Open Terminal in VS Code (View → Terminal)
4. Run: `npm install` (first time only)
5. Run: `npm start`
6. Press `Ctrl + Click` on `http://localhost:3000` in the terminal, or open it manually

---

## Method 3: Simple HTML View (Limited - No Database)

If you just want to view the HTML pages without the database:
1. Navigate to the `Clinics Project` folder
2. Right-click on `index.html`
3. Select "Open with" → Choose your browser

**Note**: Registration/Login won't work without the server running!

---

## Troubleshooting

### "npm is not recognized"
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal after installation

### "Port 3000 already in use"
- Close other applications using port 3000, OR
- Edit `server/server.js` and change `const PORT = 3000;` to `const PORT = 3001;`
- Then access: `http://localhost:3001`

### "Cannot find module"
- Make sure you're in the correct folder (`Clinics Project`)
- Run `npm install` again

### Database not working
- Make sure the server is running (`npm start`)
- Check that you see "Connected to SQLite database" message
- The database file will be created automatically in the `server/` folder

---

## What You Should See

1. **Homepage**: ClinicHub landing page with clinic categories
2. **Register**: Click "Register" to create an account
3. **Login**: Use your credentials to login
4. **Browse Clinics**: Click on any category to see clinics

---

## Stopping the Server

Press `Ctrl + C` in the terminal where the server is running.

