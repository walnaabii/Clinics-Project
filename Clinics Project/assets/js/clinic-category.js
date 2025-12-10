/**
 * Clinic Category Pages - Shared JavaScript
 * Initializes AOS animations for clinic category pages
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS (Animate On Scroll) if available
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true
    });
  }
});

