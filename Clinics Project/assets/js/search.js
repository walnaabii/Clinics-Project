/**
 * Search Functionality
 * Handles search input, API calls, and result display
 */

// Get search query from URL
function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('q') || '';
}

// Display search results
function displaySearchResults(clinics, query) {
  const container = document.getElementById('searchResultsContainer');
  const queryElement = document.getElementById('searchQuery');

  if (queryElement) {
    queryElement.textContent = query ? `Results for "${query}"` : 'All clinics';
  }

  if (!clinics || clinics.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-search" style="font-size: 48px; color: #ccc;"></i>
        <h3 class="mt-3">No clinics found</h3>
        <p class="text-muted">Try searching with different keywords</p>
        <a href="index.html" class="btn btn-primary mt-3">Back to Home</a>
      </div>
    `;
    return;
  }

  let html = `<div class="row"><div class="col-12"><p class="mb-4"><strong>${clinics.length}</strong> clinic${clinics.length !== 1 ? 's' : ''} found</p></div></div>`;

  clinics.forEach(clinic => {
    const categoryLink = getCategoryLink(clinic.category);
    html += `
      <div class="clinic-item">
        <div class="clinic-image">
          <img src="${clinic.image_url || 'assets/img/hospital.jpeg'}" alt="${clinic.name}" onerror="this.src='assets/img/hospital.jpeg'">
        </div>
        <div class="clinic-content">
          <h2>${clinic.name}</h2>
          <p>${clinic.description || 'No description available.'}</p>
          <div class="mb-3">
            ${clinic.address ? `<p class="mb-1"><i class="bi bi-geo-alt"></i> ${clinic.address}</p>` : ''}
            ${clinic.phone ? `<p class="mb-1"><i class="bi bi-telephone"></i> ${clinic.phone}</p>` : ''}
            ${clinic.email ? `<p class="mb-1"><i class="bi bi-envelope"></i> ${clinic.email}</p>` : ''}
          </div>
          <div>
            <span class="category-badge" style="background: var(--accent-color); color: white; padding: 4px 12px; border-radius: 15px; font-size: 12px; margin-right: 10px;">
              ${clinic.category}
            </span>
            ${categoryLink ? `<a href="${categoryLink}" class="btn btn-sm btn-outline-primary">View Category</a>` : ''}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Get category page link
function getCategoryLink(category) {
  const categoryMap = {
    'Eye': 'Eye clinics.html',
    'Dental': 'Dental clinics.html',
    'Cosmetic': 'Cosmetic clinics.html',
    'Orthopedic': 'Orthopedic and physiotherapy clinics.html',
    'Private Hospitals': 'Private hospitals.html'
  };
  return categoryMap[category] || null;
}

// Perform search
async function performSearch(query) {
  try {
    const clinics = await ClinicHubAPI.clinics.search(query);
    displaySearchResults(clinics, query);
  } catch (error) {
    console.error('Search error:', error);
    document.getElementById('searchResultsContainer').innerHTML = `
      <div class="alert alert-danger">
        <h4>Search Error</h4>
        <p>Unable to search clinics. Please try again later.</p>
        <a href="index.html" class="btn btn-primary">Back to Home</a>
      </div>
    `;
  }
}

// Initialize search on page load (for search-results.html)
if (window.location.pathname.includes('search-results.html')) {
  document.addEventListener('DOMContentLoaded', () => {
    const query = getSearchQuery();
    if (query) {
      performSearch(query);
    } else {
      // If no query, show all clinics
      ClinicHubAPI.clinics.getAll().then(clinics => {
        displaySearchResults(clinics, '');
      });
    }
  });
}

// Live search functionality for index page
if (document.getElementById('searchForm')) {
  let searchTimeout;
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchForm = document.getElementById('searchForm');

  // Handle form submission
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `search-results.html?q=${encodeURIComponent(query)}`;
    }
  });

  // Live search as user types (with debounce)
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    
    clearTimeout(searchTimeout);
    
    if (query.length < 2) {
      searchResults.classList.remove('show');
      searchResults.innerHTML = '';
      return;
    }

    searchTimeout = setTimeout(async () => {
      try {
        const clinics = await ClinicHubAPI.clinics.search(query);
        displayLiveSearchResults(clinics, query);
      } catch (error) {
        console.error('Live search error:', error);
      }
    }, 300);
  });

  // Hide results when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchForm.contains(e.target)) {
      searchResults.classList.remove('show');
    }
  });
}

// Display live search results dropdown
function displayLiveSearchResults(clinics, query) {
  const searchResults = document.getElementById('searchResults');
  
  if (!clinics || clinics.length === 0) {
    searchResults.innerHTML = `
      <div class="search-no-results">
        <p>No clinics found for "${query}"</p>
      </div>
    `;
    searchResults.classList.add('show');
    return;
  }

  let html = '';
  clinics.slice(0, 5).forEach(clinic => {
    html += `
      <div class="search-result-item" onclick="window.location.href='search-results.html?q=${encodeURIComponent(query)}'">
        <h4>${highlightMatch(clinic.name, query)}</h4>
        <p>${clinic.description ? truncate(clinic.description, 60) : 'No description'}</p>
        <span class="category-badge">${clinic.category}</span>
      </div>
    `;
  });

  if (clinics.length > 5) {
    html += `
      <div class="search-result-item text-center" onclick="window.location.href='search-results.html?q=${encodeURIComponent(query)}'">
        <strong>View all ${clinics.length} results →</strong>
      </div>
    `;
  }

  searchResults.innerHTML = html;
  searchResults.classList.add('show');
}

// Highlight matching text
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

// Truncate text
function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

