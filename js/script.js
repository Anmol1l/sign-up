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