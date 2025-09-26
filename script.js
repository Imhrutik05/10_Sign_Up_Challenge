let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let emailText = document.getElementById('emailText');
let passwordText = document.getElementById('passwordText');
let finalMsg = document.getElementById('finalMsg');
let submitBtn = document.getElementById('submitBtn');

finalMsg.style.display = "none";

function validateEmail(){
    let emailTerm = emailInput.value.trim();
    return emailTerm.includes(".") && emailTerm.includes("@") && emailTerm.length >= 3;
}

function validatePassword(){
    let passwordTerm = passwordInput.value.trim();
    return passwordTerm.length >= 8;
}

emailInput.addEventListener("blur", () => {
    if (validateEmail()){
        emailText.style.display = "none";
    } else {
        emailText.style.display = "block";
    }
    if (validateEmail() && validatePassword()){
        finalMsg.style.display = "block";
    }
});

passwordInput.addEventListener("blur", () => {
    if (validateEmail() && validatePassword()){
        finalMsg.style.display = "block";
    }
    if (validatePassword()){
        passwordText.style.display = "none";
    } else {
        passwordText.style.display = "block";
    }
});


let form = document.querySelector('form');
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if(validateEmail() && validatePassword()) {
        if(confirm("Are you sure?")) {
            alert("Successful signup!");
            
        } else {
            form.reset();
        }
    }
});