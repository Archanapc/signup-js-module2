const registerForm = document.getElementById('registerForm')



registerForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const regName = document.getElementById('registerName').value.trim();
    const regEmail = document.getElementById('registerEmail').value.trim().toLowerCase();
    const regPhone = document.getElementById('registerPhone').value.trim();
    const regLocation = document.getElementById('location').value.trim();
    const RegPassword = document.getElementById('registerPassword').value;
    const RegRepeatPassword = document.getElementById('registerRepeatPassword').value;
    const errormessage = document.getElementById('errorMessage')

    if (!regName || !regEmail || !regPhone || !regLocation || RegPassword || RegRepeatPassword) {

        errormessage.textContent = 'Please fill all the fields';

    }
    const emailErrormessage = document.getElementById('emailErrorMessage')
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(regEmail)) {
        emailErrormessage.textContent = "Please enter a valid email address";
        return;
    }
    const phoneErrormessage = document.getElementById('phoneErrorMessage')
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(regPhone)) {
        phoneErrormessage.textContent = "Phone number must contain exactly 10 digits";
        return;
    }


    const locationErrormessage = document.getElementById('locationErrorMessage')
    const cityPattern = /^[A-Za-z\s]+$/;
    if (!cityPattern.test(regLocation)) {
        locationErrormessage.textContent = "City should contain only alphabets";
        return;
    }


    const passwordErrorMessage = document.getElementById('passwordErrorMessage')
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!passwordPattern.test(RegPassword)) {
        passwordErrorMessage.textContent = "Password must be at least 8 characters and contain letters and numbers";
        return;
    }


    const confirmErrorMessage = document.getElementById('confirmErrorMessage')
    if (RegPassword !== RegRepeatPassword) {
        confirmErrorMessage.textContent = "Passwords do not match";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email ===regEmail)

    if(existingUser){
        errormessage.textContent = "This email is already registered. Please login."
    }

    const newUser ={
        fullname : regName,
        email : regEmail,
        phone : regPhone,
        location : regLocation,
        password : RegPassword,
        confirmPassword : RegRepeatPassword
    }
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users))
    registerForm.reset();

})

const loginForm = document.getElementById('loginForm')



loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginName").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const errorMessage = document.getElementById("loginError");

    errorMessage.textContent = "";

    if (email === "" || password === "") {
        errorMessage.textContent = "Please fill all the fields";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errorMessage.textContent = "Please enter a valid email address";
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const loggedInUser = users.find(function (user) {
        return user.email === email && user.password === password;
    });

    if (loggedInUser) {
        
        window.location.href = "https://archanapc.github.io/travel-landing-module1/";

    } else {
        errorMessage.textContent = "Invalid email or password";
    }
});