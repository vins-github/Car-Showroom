function showContent() {
    // Get the selected car type and condition
    const carType = document.querySelector('input[name="car-type"]:checked').value;
    const carCondition = document.querySelector('input[name="car-condition"]:checked').value;

    // Hide all content sections
    document.querySelectorAll('.content').forEach(content => {
        content.classList.remove('active');
    });

    // Show the selected content section
    const contentClass = `.${carType}-${carCondition}-content`;
    const contentElement = document.querySelector(contentClass);
    if (contentElement) {
        contentElement.classList.add('active');
    }
}

// Initial call to display the default selected content
document.addEventListener('DOMContentLoaded', showContent);

var copy = document.querySelector(".logos-slider").cloneNode(true);
document.querySelector(".logos").appendChild(copy);

document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navbar = document.querySelector('.navbar');

    // Tambahkan event listener untuk hamburger menu
    hamburgerMenu.addEventListener('click', function() {
        // Toggle class 'active' pada navbar saat hamburger menu diklik
        navbar.classList.toggle('active');
    });
});
