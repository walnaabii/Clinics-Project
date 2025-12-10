# ClinicHub

A medical clinic directory website with SQLite database backend. Browse and discover medical clinics in Oman by category.

## Features

- 🔐 User authentication (Register/Login) with JWT tokens
- 🏥 Clinic directory organized by categories
- ⭐ Favorite clinics functionality
- 📱 Responsive design
- 🗄️ SQLite database for data persistence
- 🔒 Secure password hashing with bcrypt

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript
- Bootstrap 5.3.7
- Font Awesome icons
- Swiper, GLightbox, and other UI libraries

### Backend
- Node.js with Express
- SQLite3 database
- JWT authentication
- bcrypt for password hashing

## Project Structure

```
Clinics Project/
├── server/
│   ├── database.js      # Database setup and helpers
│   └── server.js        # Express server and API routes
├── assets/
│   ├── css/
│   ├── js/
│   │   ├── api.js      # API utility functions
│   │   └── main.js     # Main JavaScript
│   └── img/
├── forms/
├── index.html
├── login.html
├── register.html
├── [Category].html
├── [Clinic].html
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps

1. **Install Dependencies**
   ```bash
   cd "Clinics Project"
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Frontend: Open `index.html` in your browser or navigate to `http://localhost:3000`
   - API: Available at `http://localhost:3000/api`

## Database Schema

### Users Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT)
- `email` (TEXT UNIQUE)
- `password` (TEXT - hashed)
- `created_at` (DATETIME)

### Clinics Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT)
- `category` (TEXT)
- `description` (TEXT)
- `image_url` (TEXT)
- `address` (TEXT)
- `phone` (TEXT)
- `email` (TEXT)
- `website` (TEXT)
- `created_at` (DATETIME)

### User Favorites Table
- `id` (INTEGER PRIMARY KEY)
- `user_id` (INTEGER - Foreign Key)
- `clinic_id` (INTEGER - Foreign Key)
- `created_at` (DATETIME)

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `GET /api/me` - Get current user (requires auth)

### Clinics
- `GET /api/clinics` - Get all clinics
- `GET /api/clinics/category/:category` - Get clinics by category
- `GET /api/clinics/:id` - Get clinic by ID

### Favorites
- `GET /api/favorites` - Get user favorites (requires auth)
- `POST /api/favorites` - Add favorite (requires auth)
- `DELETE /api/favorites/:clinicId` - Remove favorite (requires auth)

## Environment Variables

Create a `.env` file (optional) for production:

```
PORT=3000
JWT_SECRET=your-super-secret-key-change-this-in-production
```

## Security Notes

- Passwords are hashed using bcrypt before storage
- JWT tokens are used for authentication
- API endpoints are protected with authentication middleware
- CORS is enabled for development (configure for production)

## Development

### Adding New Clinics

You can add clinics directly to the database or through the API. The database is automatically seeded with initial clinic data on first run.

### Database Location

The SQLite database file (`clinichub.db`) is created in the `server/` directory on first run.

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, change it in `server/server.js` or set the `PORT` environment variable.

### Database Errors
Make sure the `server/` directory has write permissions for creating the database file.

### CORS Issues
If you encounter CORS errors, check that the API base URL in `assets/js/api.js` matches your server URL.

## License

MIT License - See LICENSE file for details

## Author

Zainab Salim Al-Nahdi

---

**Note**: This project uses SQLite for simplicity. For production use with high traffic, consider migrating to PostgreSQL or MySQL.

