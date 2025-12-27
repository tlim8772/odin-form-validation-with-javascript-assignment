const form = document.querySelector('.form > form');

const emailInput = form.querySelector('#email');
const emailError = form.querySelector('#email + div');

const countryInput = form.querySelector('#country');
const countryError = form.querySelector('#country + div');

const postalCodeInput = form.querySelector('#postal-code');
const postalCodeError = form.querySelector('#postal-code + div');

const passwordInput = form.querySelector('#password');
const passwordError = form.querySelector('#password + div');

const confirmPasswordInput = form.querySelector('#confirm-password');
const confirmPasswordError = form.querySelector('#confirm-password + div');

const submit = form.querySelector('button:last-child');

function setInvalid(input) {
    input.classList.remove('valid');
    input.classList.add('invalid');
}

function setValid(input) {
    input.classList.remove('invalid');
    input.classList.add('valid');
}

function validateEmail(email) {
    if (email.length == 0) {
        return 'email is missing'
    }
    
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email)) {
        return 'email is not valid';
    }
    
    return '';
}

function emailHelper() {
    const email = emailInput.value;
    const error = validateEmail(email);
    (error == '') ? setValid(emailInput) : setInvalid(emailInput);
    emailError.textContent = error;
}

function validateCountry(v) {
    if (v.length == 0) {
        return 'country is missing';
    }
    return '';
}

function countryHelper() {
    const c = countryInput.value;
    const err = validateCountry(c);
    (err == '') ? setValid(countryInput) : setInvalid(countryInput);
    countryError.textContent = err;
}

function validatePostalCode(v) {
    if (v.length == 0) {
        return 'postal code is missing';
    }

    const p = /^\d{6}$/;
    if (!p.test(v)) {
        return 'postal code must be a 6 digit number';
    }

    return '';
}

function postalCodeHelper() {
    const v = postalCodeInput.value;
    const err = validatePostalCode(v);
    (err == '') ? setValid(postalCodeInput) : setInvalid(postalCodeInput);
    postalCodeError.textContent = err;
}

function validatePassword(v) {
    if (v.length == 0) {
        return 'password is missing';
    }

    if (v.length < 6) {
        return 'password must have at least 6 chars';
    }

    return '';
}

function passwordHelper() {
    const v = passwordInput.value;
    const err = validatePassword(v);
    (err == '') ? setValid(passwordInput) : setInvalid(passwordInput);
    passwordError.textContent = err;
}

function validateConfirmPassword(v1, v2) {
    if (v1 !== v2) {
        return 'password and confirm password do not match';
    }

    return '';
}

function confirmPasswordHelper() {
    const v1 = passwordInput.value;
    const v2 = confirmPasswordInput.value;
    const err = validateConfirmPassword(v1, v2);
    (err == '') ? setValid(confirmPasswordInput) : setInvalid(confirmPasswordInput);
    confirmPasswordError.textContent = err;
}

emailInput.addEventListener('input', emailHelper);
emailInput.addEventListener('blur', emailHelper);

countryInput.addEventListener('input', countryHelper);
countryInput.addEventListener('blur', countryHelper);

postalCodeInput.addEventListener('input', postalCodeHelper);
postalCodeInput.addEventListener('blur', postalCodeHelper);

passwordInput.addEventListener('input', passwordHelper);
passwordInput.addEventListener('blur', passwordHelper);

confirmPasswordInput.addEventListener('input', confirmPasswordHelper);
confirmPasswordInput.addEventListener('blur', confirmPasswordHelper);

submit.addEventListener('click', (e) => {
    e.preventDefault();

    const err = validateEmail(emailInput.value)
        + validateCountry(countryInput.value)
        + validatePostalCode(postalCodeInput.value)
        + validatePassword(passwordInput.value)
        + validateConfirmPassword(passwordInput.value, confirmPasswordInput.value);

    console.log(err);

    if (err != '') {
        alert('Some input are invalid');
    } else {
        alert('Well done');
    }
})
