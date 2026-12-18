
// PAGE NAVIGATION FUNCTION

function showPage(pageId) {

    // Get all pages
    const pages = document.querySelectorAll('.page');

    // Hide all pages
    pages.forEach(function(page) {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Default page
showPage('home');
