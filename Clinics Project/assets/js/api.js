/**
 * API Utility for ClinicHub
 * Handles all API calls to the backend server
 */

// API Base URL - Change this if your server runs on a different port or domain
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3000/api'
  : '/api'; // For production, use relative path

// Get stored token from localStorage
function getToken() {
  return localStorage.getItem('token');
}

// Store token in localStorage
function setToken(token) {
  localStorage.setItem('token', token);
}

// Remove token from localStorage
function removeToken() {
  localStorage.removeItem('token');
}

// Get current user from localStorage
function getCurrentUser() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

// Store current user in localStorage
function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

// Remove current user from localStorage
function removeCurrentUser() {
  localStorage.removeItem('currentUser');
}

// API request helper
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    },
    ...options
  };

  try {
    const response = await fetch(url, config);
    
    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      // If not JSON, it's likely an HTML error page
      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}. Make sure the server is running.`);
      }
      throw new Error('Server returned invalid response format');
    }
    
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `Request failed: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    // Provide more helpful error messages
    if (error.message.includes('Failed to fetch') || error.message.includes('ERR_FAILED')) {
      throw new Error('Cannot connect to server. Make sure the server is running on http://localhost:3000');
    }
    throw error;
  }
}

// Auth API
const authAPI = {
  // Register new user
  register: async (name, email, password) => {
    const data = await apiRequest('/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
    
    if (data.token && data.user) {
      setToken(data.token);
      setCurrentUser(data.user);
    }
    
    return data;
  },

  // Login user
  login: async (email, password) => {
    const data = await apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (data.token && data.user) {
      setToken(data.token);
      setCurrentUser(data.user);
    }
    
    return data;
  },

  // Get current user
  getCurrentUser: async () => {
    return await apiRequest('/me');
  },

  // Logout (client-side only)
  logout: () => {
    removeToken();
    removeCurrentUser();
  }
};

// Clinics API
const clinicsAPI = {
  // Get all clinics
  getAll: async () => {
    return await apiRequest('/clinics');
  },

  // Get clinics by category
  getByCategory: async (category) => {
    return await apiRequest(`/clinics/category/${encodeURIComponent(category)}`);
  },

  // Get clinic by ID
  getById: async (id) => {
    return await apiRequest(`/clinics/${id}`);
  },

  // Search clinics
  search: async (query) => {
    return await apiRequest(`/clinics/search/${encodeURIComponent(query)}`);
  }
};

// Favorites API
const favoritesAPI = {
  // Get user favorites
  getAll: async () => {
    return await apiRequest('/favorites');
  },

  // Add favorite
  add: async (clinicId) => {
    return await apiRequest('/favorites', {
      method: 'POST',
      body: JSON.stringify({ clinicId })
    });
  },

  // Remove favorite
  remove: async (clinicId) => {
    return await apiRequest(`/favorites/${clinicId}`, {
      method: 'DELETE'
    });
  }
};

// Export for use in other scripts
window.ClinicHubAPI = {
  auth: authAPI,
  clinics: clinicsAPI,
  favorites: favoritesAPI,
  getCurrentUser: getCurrentUser,
  isAuthenticated: () => !!getToken()
};

