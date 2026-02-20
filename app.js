// Simple script for multi-page app
console.log('Free Festival Finder - CP 328.5 Loading...');

// Test if elements exist
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, checking elements...');
    
    // Test basic functionality
    const navLinks = document.querySelectorAll('nav a');
    console.log('Found nav links:', navLinks.length);
    
    // Add click handlers for navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            console.log('Navigation clicked:', link.href);
            // Navigation works normally
        });
    });
    
    console.log('App initialized successfully!');
});
