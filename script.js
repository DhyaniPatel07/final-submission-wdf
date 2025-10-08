const form = document.getElementById('registerForm');

const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const ageField = document.getElementById('age');
const passwordField = document.getElementById('password');
const confirmPasswordField = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const ageError = document.getElementById('ageError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');

const strengthText = document.getElementById('strength');

// Password strength meter
passwordField.addEventListener('input', () => {
    const pass = passwordField.value;
    let strength = 0;

    if (pass.length >= 6) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[@$!%*?&]/.test(pass)) strength++;

    if (pass.length === 0) {
        strengthText.textContent = '';
    } else if (strength <= 1) {
        strengthText.textContent = 'Weak';
        strengthText.style.color = 'red';
    } else if (strength === 2) {
        strengthText.textContent = 'Medium';
        strengthText.style.color = 'orange';
    } else {
        strengthText.textContent = 'Strong';
        strengthText.style.color = 'green';
    }
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear old errors
    nameError.textContent = '';
    emailError.textContent = '';
    ageError.textContent = '';
    passwordError.textContent = '';
    confirmError.textContent = '';

    let isValid = true;

    // Name validation
    if (nameField.value.trim() === '') {
        nameError.textContent = 'Full name is required';
        isValid = false;
    }

    // Email validation
    if (emailField.value.trim() === '') {
        emailError.textContent = 'Email is required';
        isValid = false;
    } else if (!emailField.checkValidity()) {
        emailError.textContent = 'Enter a valid email address';
        isValid = false;
    }

    // Age validation
    if (ageField.value.trim() === '') {
        ageError.textContent = 'Age is required';
        isValid = false;
    } else if (ageField.value < 10 || ageField.value > 80) {
        ageError.textContent = 'Age must be between 10 and 80';
        isValid = false;
    }

    // Password validation
    if (passwordField.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        isValid = false;
    }

    // Confirm password validation
    if (confirmPasswordField.value !== passwordField.value) {
        confirmError.textContent = 'Passwords do not match';
        isValid = false;
    }

    if (isValid) {
        alert('Registration successful!');
        form.reset();
        strengthText.textContent = '';
    }
});
