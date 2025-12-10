const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const DB_PATH = path.join(__dirname, 'clinichub.db');

// Create database connection
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating users table:', err.message);
    } else {
      console.log('Users table ready.');
    }
  });

  // Clinics table
  db.run(`CREATE TABLE IF NOT EXISTS clinics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    address TEXT,
    phone TEXT,
    email TEXT,
    website TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating clinics table:', err.message);
    } else {
      console.log('Clinics table ready.');
      seedClinics();
    }
  });

  // User favorites table
  db.run(`CREATE TABLE IF NOT EXISTS user_favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    clinic_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (clinic_id) REFERENCES clinics(id),
    UNIQUE(user_id, clinic_id)
  )`, (err) => {
    if (err) {
      console.error('Error creating user_favorites table:', err.message);
    } else {
      console.log('User favorites table ready.');
    }
  });
}

// Seed initial clinic data
function seedClinics() {
  db.get('SELECT COUNT(*) as count FROM clinics', (err, row) => {
    if (err) {
      console.error('Error checking clinics:', err.message);
      return;
    }

    if (row.count === 0) {
      const clinics = [
        // Eye Clinics
        {
          name: 'German Eye Centre',
          category: 'Eye',
          description: 'Leading eye care center with advanced technology and experienced specialists.',
          image_url: 'assets/img/eye1.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@germaneye.om',
          website: 'https://germaneye.om'
        },
        {
          name: 'Muscat Eye Laser Center',
          category: 'Eye',
          description: 'Specialized in laser eye surgery and advanced eye treatments.',
          image_url: 'assets/img/eye2.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@muscateye.om',
          website: 'https://muscateye.om'
        },
        // Dental Clinics
        {
          name: 'Islam Dental Clinic',
          category: 'Dental',
          description: 'Comprehensive dental care with modern facilities.',
          image_url: 'assets/img/teeth.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@islamdental.om',
          website: 'https://islamdental.om'
        },
        {
          name: 'Modern Dental Clinic',
          category: 'Dental',
          description: 'Advanced dental treatments and cosmetic dentistry.',
          image_url: 'assets/img/teeth2.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@moderndental.om',
          website: 'https://moderndental.om'
        },
        {
          name: 'DCC Clinic',
          category: 'Dental',
          description: 'Dental care center providing quality services.',
          image_url: 'assets/img/teeth1.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@dcc.om',
          website: 'https://dcc.om'
        },
        // Cosmetic Clinics
        {
          name: 'Arak Medical Clinic',
          category: 'Cosmetic',
          description: 'Beauty and cosmetic treatments.',
          image_url: 'assets/img/Beautification.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@arak.om',
          website: 'https://arak.om'
        },
        // Orthopedic Clinics
        {
          name: 'Lamasat Ayurveda Clinic',
          category: 'Orthopedic',
          description: 'Ayurvedic treatments and physiotherapy.',
          image_url: 'assets/img/Physical therapy.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@lamasat.om',
          website: 'https://lamasat.om'
        },
        // Private Hospitals
        {
          name: 'Aster Royal AlRaffah Hospital',
          category: 'Private Hospitals',
          description: 'Multi-specialty hospital with comprehensive healthcare services.',
          image_url: 'assets/img/hospital.jpeg',
          address: 'Ghubra, Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@asteroman.om',
          website: 'https://asteroman.om'
        },
        {
          name: 'Oman International Hospital',
          category: 'Private Hospitals',
          description: 'International standard healthcare facility.',
          image_url: 'assets/img/hospital1.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@oih.om',
          website: 'https://oih.om'
        },
        {
          name: 'Shifa Hospital',
          category: 'Private Hospitals',
          description: 'Quality healthcare services in the heart of Muscat.',
          image_url: 'assets/img/hospital2.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@shifa.om',
          website: 'https://shifa.om'
        },
        {
          name: 'Biruni Medical Center',
          category: 'Private Hospitals',
          description: 'Medical center providing various healthcare services.',
          image_url: 'assets/img/hospital.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@biruni.om',
          website: 'https://biruni.om'
        },
        {
          name: 'Medical City Polyclinic',
          category: 'Private Hospitals',
          description: 'Polyclinic offering multiple medical specialties.',
          image_url: 'assets/img/hospital1.jpeg',
          address: 'Muscat, Oman',
          phone: '+968 XXXX XXXX',
          email: 'info@medicalcity.om',
          website: 'https://medicalcity.om'
        }
      ];

      const stmt = db.prepare(`INSERT INTO clinics (name, category, description, image_url, address, phone, email, website) 
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);

      clinics.forEach(clinic => {
        stmt.run([
          clinic.name,
          clinic.category,
          clinic.description,
          clinic.image_url,
          clinic.address,
          clinic.phone,
          clinic.email,
          clinic.website
        ]);
      });

      stmt.finalize((err) => {
        if (err) {
          console.error('Error seeding clinics:', err.message);
        } else {
          console.log('Clinics seeded successfully.');
        }
      });
    }
  });
}

// Database helper functions
const dbHelpers = {
  // User operations
  createUser: (name, email, password) => {
    return new Promise((resolve, reject) => {
      bcrypt.hash(password, 10, (err, hash) => {
        if (err) return reject(err);
        
        db.run(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, hash],
          function(err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, name, email });
          }
        );
      });
    });
  },

  getUserByEmail: (email) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  getUserById: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, name, email, created_at FROM users WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  // Clinic operations
  getAllClinics: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM clinics ORDER BY name', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getClinicsByCategory: (category) => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM clinics WHERE category = ? ORDER BY name', [category], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getClinicById: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM clinics WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  // Search clinics by name, description, or category
  searchClinics: (searchTerm) => {
    return new Promise((resolve, reject) => {
      const searchPattern = `%${searchTerm}%`;
      db.all(
        `SELECT * FROM clinics 
         WHERE name LIKE ? 
            OR description LIKE ? 
            OR category LIKE ?
         ORDER BY 
           CASE 
             WHEN name LIKE ? THEN 1
             WHEN category LIKE ? THEN 2
             ELSE 3
           END,
           name`,
        [searchPattern, searchPattern, searchPattern, `%${searchTerm}%`, `%${searchTerm}%`],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  },

  // Favorites operations
  addFavorite: (userId, clinicId) => {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT OR IGNORE INTO user_favorites (user_id, clinic_id) VALUES (?, ?)',
        [userId, clinicId],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
  },

  removeFavorite: (userId, clinicId) => {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM user_favorites WHERE user_id = ? AND clinic_id = ?',
        [userId, clinicId],
        function(err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
  },

  getUserFavorites: (userId) => {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT c.* FROM clinics c 
         INNER JOIN user_favorites uf ON c.id = uf.clinic_id 
         WHERE uf.user_id = ? 
         ORDER BY uf.created_at DESC`,
        [userId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }
};

module.exports = { db, dbHelpers };

