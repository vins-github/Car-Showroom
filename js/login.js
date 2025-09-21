document.addEventListener('DOMContentLoaded', function() {
    const wrapper = document.querySelector('.wrapper');
    const btnPopup = document.querySelector('.btn-login-popup');
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = loginForm.querySelector('input[name="username"]').value;
        const email = loginForm.querySelector('input[name="email"]').value;
        const password = loginForm.querySelector('input[name="password"]').value;
        const confirmPassword = loginForm.querySelector('input[name="confirm-password"]').value;
        const number =  loginForm.querySelector('input[name="number"]').value;

        console.log("Email:", email);
        console.log("Password:", password);

        let hasCapitalLetter = false; 
        for (let i = 0; i < username.length; i++) {
            const char = username[i];
            if (char >= 'A' && char <= 'Z') { 
                hasCapitalLetter = true;
                break; 
            }
        }

        if (!hasCapitalLetter) { 
            alert("Username must contain at least one capital letter.");
            return;
        }

        if (!email.includes('@')) {
            alert("Email must contain an '@' symbol.");
            return;
        }
        
        if(number.length < 5){
            alert("Phone number at least 5 number");
            return;
        }

        
        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }

        
        if (password !== confirmPassword) {
            alert("Password and confirm password do not match.");
            return;
        }

        alert("Login successfully");
        window.location.href = "../html/home.html";
        console.log("Login successful!");

        wrapper.classList.remove('active-popup');
    });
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
