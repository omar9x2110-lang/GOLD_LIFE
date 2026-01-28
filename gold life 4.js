// script.js
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        // هنا يمكنك إضافة كود للتعامل مع تسجيل الدخول
        console.log('تسجيل الدخول');
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        // هنا يمكنك إضافة كود للتعامل مع التسجيل
        console.log('تسجيل جديد');
    });
}