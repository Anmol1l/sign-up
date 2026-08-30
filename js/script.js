const email = document.querySelector('#email');
const emailError = document.querySelector('.email span.error');

email.addEventListener('blur', (event) => {
    const element = event.target;

    if (element.matches(':user-invalid')) {
        emailError.className = "error";
        showEmailError();
    } else {
        emailError.textContent = "";
        emailError.className = "error";
    }
})

// for removing error message as soon as user enters correct input

email.addEventListener('input', (event) => {
    const element = event.target;

    if (element.matches(':user-valid')) {
        emailError.textContent = "";
        emailError.className = "error";
    }
})

function showEmailError() {
    if (email.validity.valueMissing) {
        emailError.textContent = "Enter a valid email address";
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Enter a valid email address";
    }
    emailError.className = "error active";
}

const phone = document.querySelector('#phone');
const phoneError = document.querySelector('.phone span.error');

phone.addEventListener('blur', (event) => {
    const element = event.target;

    if (element.matches(':user-invalid')) {
        phoneError.className = "error";
        showPhoneError();
    }
    else {
        phoneError.textContent = "";
        phoneError.className = "error";
    }
})

phone.addEventListener('input', (event) => {
    const element = event.target;

    if (element.matches(':user-valid')) {
        phoneError.textContent = "";
        phoneError.className = "error";
    }
})

function showPhoneError() {
    if (phone.validity.patternMismatch) {
        phoneError.textContent = "Enter a valid Indian Phone Number";
    }
    phoneError.className = "error active";
}

const password = document.querySelector('#password');
const passCheck = document.querySelector('.password-check');
const length = document.querySelector('#length');
const uppercase = document.querySelector('#uppercase');
const lowercase = document.querySelector('#lowercase');
const number = document.querySelector('#number');
const char = document.querySelector('#char');

password.addEventListener('input', (event) => {
    const input = event.target;

    const uppercaseRegex = /[A-Z]/;
    const lowercaseRegex = /[a-z]/;
    const numberRegex = /\d/;
    const specialCharRegex = /[^a-zA-Z0-9 ]/;

    if(input.value.length > 8) {
        length.style.color = "green";
    } else if(input.value.length < 8) {
        length.style.color = "red";
    }

    if(uppercaseRegex.test(input.value)) {
        uppercase.style.color = "green"
    } else {
        uppercase.style.color = "red"
    }

    if(lowercaseRegex.test(input.value)) {
        lowercase.style.color = "green";
    } else {
        lowercase.style.color = "red";
    }

    if(numberRegex.test(input.value)) {
        number.style.color = "green";
    } else {
        number.style.color = "red";
    }

    if(specialCharRegex.test(input.value)) {
        char.style.color = "green";
    } else {
        char.style.color = "red";
    }
})

password.addEventListener('focus', (event) => {
    passCheck.style.display = "block";
})

password.addEventListener('blur', (event) => {
    passCheck.style.display = "none";
})

const confirmPassword = document.querySelector('#confirm-password');

confirmPassword.addEventListener('blur', (event) => {
    const passwordValue = password.value;
    const input = event.target.value;

    if(input != passwordValue) {
        confirmPassword.setCustomValidity("Passwords do not match");
    } else if (input == passwordValue){
        confirmPassword.setCustomValidity("")
    }
})