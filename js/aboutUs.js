document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navbar = document.querySelector('.navbar');

    // Tambahkan event listener untuk hamburger menu
    hamburgerMenu.addEventListener('click', function() {
        // Toggle class 'active' pada navbar saat hamburger menu diklik
        navbar.classList.toggle('active');
    });
});
