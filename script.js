const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    if (!emailInput.value.trim()) {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailInput.checkValidity()) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (!passwordInput.value) {
        passwordError.textContent = "Please enter your password.";
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Login successful!";
        form.reset();
    }
});
