document.addEventListener('DOMContentLoaded', () => {
    console.log('auth.js loaded');

    // ===== NAVBAR TOGGLE =====
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // ===== LOGIN FORM =====
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!username || !password) {
                alert('Please fill in all fields!');
                return;
            }

            // Get users from localStorage
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // Check credentials
            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                alert('Login successful!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid username or password!');
            }
        });
    }

    // ===== REGISTER FORM =====
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            const confirmPassword = document.getElementById('confirm-password').value.trim();

            if (!username || !email || !password || !confirmPassword) {
                alert('Please fill in all fields!');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            // Get existing users
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if username/email already exists
            if (users.some(u => u.username === username || u.email === email)) {
                alert('Username or email already exists!');
                return;
            }

            // Save new user
            users.push({ username, email, password });
            localStorage.setItem('users', JSON.stringify(users));

            alert('Registration successful! You can now login.');
            window.location.href = 'login.html';
        });
    }
});
