// Password Generator JavaScript

// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// DOM elements
const passwordField = document.getElementById('password');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');
const lengthInput = document.getElementById('length');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');

// Generate password function
function generatePassword() {
    const length = parseInt(lengthInput.value);
    let charPool = '';
    let password = '';

    // Build character pool based on selected options
    if (uppercaseCheckbox.checked) {
        charPool += uppercaseChars;
    }
    if (lowercaseCheckbox.checked) {
        charPool += lowercaseChars;
    }
    if (numbersCheckbox.checked) {
        charPool += numberChars;
    }
    if (symbolsCheckbox.checked) {
        charPool += symbolChars;
    }

    // Check if at least one option is selected
    if (charPool === '') {
        alert('Please select at least one character type!');
        return;
    }

    // Generate password
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charPool.length);
        password += charPool[randomIndex];
    }

    // Display password
    passwordField.value = password;
}

// Copy password to clipboard
async function copyPassword() {
    try {
        await navigator.clipboard.writeText(passwordField.value);
        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = '#4CAF50';
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#4CAF50';
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        passwordField.select();
        document.execCommand('copy');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }
}

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Generate initial password on load
document.addEventListener('DOMContentLoaded', generatePassword);

// Allow Enter key to generate password
lengthInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generatePassword();
    }
});
