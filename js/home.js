let scrollContainer = document.querySelector(".gallery");
let backBtn = document.querySelector("#backBtn");
let nextBtn = document.querySelector("#nextBtn");

scrollContainer.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
});

nextBtn.addEventListener("click", () =>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft += 1000;
});

backBtn.addEventListener("click", () =>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft -= 1000;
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

const phrases = ['Welcome', 'Bonjour', 'Hola', 'Ciao', 'halo'];
  let index = 0;

  function rotate() {
    document.getElementById('welcome').innerText = phrases[index];
    index = (index + 1) % phrases.length;
    setTimeout(rotate, 2000); // Rotate every 2 seconds
  }

  rotate();
