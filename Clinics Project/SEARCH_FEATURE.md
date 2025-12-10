# Search Functionality Documentation

## Overview
A comprehensive search feature has been added to ClinicHub that allows users to search for clinics by name, description, or category.

## Features

### 1. **Live Search (Type-ahead)**
- Search bar in the header with real-time suggestions
- Shows up to 5 results as you type
- Debounced input (300ms delay) for performance
- Click outside to close results dropdown

### 2. **Search Results Page**
- Dedicated page (`search-results.html`) for full search results
- Displays all matching clinics with details
- Shows clinic images, descriptions, contact info, and categories
- Links to category pages

### 3. **Backend Search API**
- Endpoint: `GET /api/clinics/search/:query`
- Searches across:
  - Clinic name
  - Description
  - Category
- Results are ordered by relevance (name matches first)

## Files Added/Modified

### New Files
- `assets/css/search.css` - Search UI styles
- `assets/js/search.js` - Search functionality JavaScript
- `search-results.html` - Search results page
- `SEARCH_FEATURE.md` - This documentation

### Modified Files
- `server/database.js` - Added `searchClinics()` function
- `server/server.js` - Added search API endpoint
- `assets/js/api.js` - Added `clinics.search()` method
- `index.html` - Added search bar to header

## API Endpoint

### Search Clinics
```
GET /api/clinics/search/:query
```

**Parameters:**
- `query` (URL parameter) - Search term

**Response:**
```json
[
  {
    "id": 1,
    "name": "German Eye Centre",
    "category": "Eye",
    "description": "Leading eye care center...",
    "image_url": "assets/img/eye1.jpeg",
    "address": "Muscat, Oman",
    "phone": "+968 XXXX XXXX",
    "email": "info@germaneye.om",
    "website": "https://germaneye.om",
    "created_at": "2025-01-01 12:00:00"
  }
]
```

## Usage

### For Users
1. Type in the search bar in the header
2. See live suggestions as you type
3. Click a suggestion or press Enter to see full results
4. View detailed results on the search results page

### For Developers
```javascript
// Search clinics
const results = await ClinicHubAPI.clinics.search('dental');
console.log(results);
```

## Search Algorithm
- Uses SQL LIKE queries for pattern matching
- Searches in: name, description, category
- Results ordered by:
  1. Name matches (highest priority)
  2. Category matches
  3. Description matches
- Case-insensitive search

## Styling
- Search bar styled to match site theme
- Dropdown results with hover effects
- Responsive design (hidden on mobile, shown on desktop)
- Category badges for easy identification

## Future Enhancements
- Add filters (by category, location)
- Add sorting options (name, category)
- Add search history
- Add "no results" suggestions
- Add fuzzy search for typos

