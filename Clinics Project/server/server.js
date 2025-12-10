const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { dbHelpers } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// JWT verification middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await dbHelpers.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create user
    const user = await dbHelpers.createUser(name, email, password);
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Account created successfully',
      user: { id: user.id, name: user.name, email: user.email },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user from database
    const user = await dbHelpers.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Incorrect email or password' });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Incorrect email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      user: { id: user.id, name: user.name, email: user.email },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Get current user
app.get('/api/me', authenticateToken, async (req, res) => {
  try {
    const user = await dbHelpers.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ==================== CLINIC ROUTES ====================

// Get all clinics
app.get('/api/clinics', async (req, res) => {
  try {
    const clinics = await dbHelpers.getAllClinics();
    res.json(clinics);
  } catch (error) {
    console.error('Get clinics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Search clinics (MUST be before /:id route to avoid route conflicts)
app.get('/api/clinics/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    const clinics = await dbHelpers.searchClinics(query.trim());
    res.json(clinics);
  } catch (error) {
    console.error('Search clinics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get clinics by category
app.get('/api/clinics/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const clinics = await dbHelpers.getClinicsByCategory(category);
    res.json(clinics);
  } catch (error) {
    console.error('Get clinics by category error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get clinic by ID (MUST be last to avoid matching "search" or "category" as IDs)
app.get('/api/clinics/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Check if id is a number to avoid matching "search" or "category"
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid clinic ID' });
    }
    const clinic = await dbHelpers.getClinicById(id);
    if (!clinic) {
      return res.status(404).json({ error: 'Clinic not found' });
    }
    res.json(clinic);
  } catch (error) {
    console.error('Get clinic error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ==================== FAVORITES ROUTES ====================

// Get user favorites
app.get('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const favorites = await dbHelpers.getUserFavorites(req.user.id);
    res.json(favorites);
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add favorite
app.post('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const { clinicId } = req.body;
    if (!clinicId) {
      return res.status(400).json({ error: 'Clinic ID is required' });
    }
    await dbHelpers.addFavorite(req.user.id, clinicId);
    res.json({ message: 'Clinic added to favorites' });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove favorite
app.delete('/api/favorites/:clinicId', authenticateToken, async (req, res) => {
  try {
    const { clinicId } = req.params;
    await dbHelpers.removeFavorite(req.user.id, clinicId);
    res.json({ message: 'Clinic removed from favorites' });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Serving static files from: ${path.join(__dirname, '..')}`);
});

