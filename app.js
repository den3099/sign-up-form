const form = document.querySelector("#form-section");

function passwordValidation() {
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirm-password");

    if (password.value === confirmPassword.value) {
        confirmPassword.setCustomValidity("");
        document.getElementById("button").disabled = false;
    } else {
        confirmPassword.setCustomValidity("Passwords do not match");
        document.getElementById("button").disabled = false;
    };
};

function nameValidation() {
    let firstName = document.getElementById("first-name");
    let lastName = document.getElementById("last-name");

    if (firstName.validity.patternMismatch) {
        firstName.setCustomValidity("Only letters are allowed. Must be at least 2 characters long.");
    } else {
        firstName.setCustomValidity("");
    }

    if (lastName.validity.patternMismatch) {
        lastName.setCustomValidity("Only letters are allowed. Must be at least 2 characters long.");
    } else {
        lastName.setCustomValidity("");
    };
};