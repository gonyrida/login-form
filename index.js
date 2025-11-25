const form = document.getElementById('loginForm');
const messageDiv = document.getElementById('message');

const validEmail = 'eve.holt@reqres.in';
const validPassword = 'cityslicka';

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email !== validEmail || password !== validPassword) {
        messageDiv.innerHTML = 'Invalid email or password.';
        messageDiv.style.color = 'red';
        return;
    }

    const loginData = {
        email: email,
        password: password
    };

    fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Login failed');
           
        }
        return response.json();
    })
    .then(data => {
        alert("Login successful!");
    })
    .catch(error => {
       
        messageDiv.innerHTML = `Error: ${error.message}`;
        messageDiv.style.color = 'red';
       
    });
});


const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const passwordToggleIcon = document.getElementById('passwordToggleIcon');

passwordToggle.addEventListener('click', function() {
    const isPasswordVisible = passwordInput.type === 'text';
    passwordInput.type = isPasswordVisible ? 'password' : 'text';
    passwordToggleIcon.className = isPasswordVisible ? 'bi bi-eye-slash-fill' : 'bi bi-eye-fill';
});
