function passwordValidation() {
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirm-password");

    if (password.value === confirmPassword.value) {
        confirmPassword.setCustomValidity("");
        document.getElementById("sign-up-btn").disabled = false;
    } else {
        confirmPassword.setCustomValidity("Passwords do not match");
        document.getElementById("sign-up-btn").disabled = true;
    };
};

function nameValidation() {
    let firstName = document.getElementById("first-name");
    let lastName = document.getElementById("last-name");

    if (firstName.validity.patternMismatch) {
        firstName.setCustomValidity("Only letters are allowed. Must be at least 2 characters long.");
        document.getElementById("sign-up-btn").disabled = true;
    } else if (lastName.validity.patternMismatch) {
        lastName.setCustomValidity("Only letters are allowed. Must be at least 2 characters long.");
        document.getElementById("sign-up-btn").disabled = true;
    } else {
        firstName.setCustomValidity("");
        lastName.setCustomValidity("");
        document.getElementById("sign-up-btn").disabled = false;
    }
};

function entriesValidation() {
    let email = document.getElementById("email");
    let phoneNumber = document.getElementById("phone-number");

    if (email.validity.valid) {
        document.getElementById("sign-up-btn").disabled = false;
    } else if (phoneNumber.validity.valid) {
        document.getElementById("sign-up-btn").disabled = false;
    } else {
        document.getElementById("sign-up-btn").disabled = true;
    }
}