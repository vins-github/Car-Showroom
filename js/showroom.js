document.addEventListener('DOMContentLoaded', function() {
    let currentIndex = 0;
    const images = document.querySelectorAll('input[name="image"]');
    const imageCount = images.length;
    const intervalTime = 3000; // Time in milliseconds

    function showNextImage() {
        if (currentIndex < imageCount - 1) {
            images[currentIndex].checked = false; // Uncheck the current image
            currentIndex++; // Move to the next image
        } else {
            images[currentIndex].checked = false; // Uncheck the current image
            currentIndex = 0; // Reset to the first image
        }
        images[currentIndex].checked = true; // Check the next image
    }

    // Show the first image instantly
    images[currentIndex].checked = true;

    // Start the interval after 3 seconds
    setTimeout(function() {
        setInterval(showNextImage, intervalTime);
    }, 3000);
});

document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navbar = document.querySelector('.navbar');

    // Tambahkan event listener untuk hamburger menu
    hamburgerMenu.addEventListener('click', function() {
        // Toggle class 'active' pada navbar saat hamburger menu diklik
        navbar.classList.toggle('active');
    });
});



