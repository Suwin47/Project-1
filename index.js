var submit = document.getElementById("submit");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var passwordInput = document.getElementById("password");

var nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var phoneRegex = /^\d{10}$/;
var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

function setError(selector, show) {
    document.querySelector(selector).style.display = show ? "inline" : "none";
}

function validateForm(showErrors) {
    var isNameValid = nameRegex.test(nameInput.value);
    var isEmailValid = emailRegex.test(emailInput.value);
    var isPhoneValid = phoneRegex.test(phoneInput.value);
    var isPasswordValid = passwordRegex.test(passwordInput.value);

    if (showErrors) {
        setError(".nameError", !isNameValid);
        setError(".emailError", !isEmailValid);
        setError(".phoneError", !isPhoneValid);
        setError(".passwordError", !isPasswordValid);
    }

    submit.disabled = !(isNameValid && isEmailValid && isPhoneValid && isPasswordValid);
    return !submit.disabled;
}

[nameInput, emailInput, phoneInput, passwordInput].forEach(function (input) {
    input.addEventListener("input", function () {
        validateForm(true);
    });
});

validateForm(false);

submit.addEventListener("click", function (event) {
    event.preventDefault();

    if (validateForm(true)) {
        alert("Form Submitted Successfully!");
    }
});
