const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        togglePassword.classList.replace("fa-eye-slash", "fa-eye");

    }

});

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const userEmail = email.value.trim();
    const userPassword = password.value.trim();

    if (userEmail === "" || userPassword === "") {

        alert("Please fill all fields");
        return;

    }

    if (
        userEmail === "admin@placepilot.com" &&
        userPassword === "admin123"
    ) {

        localStorage.setItem("isLoggedIn", "true");

        window.location.href = "pages/dashboard.html";

    } else {

        alert("Invalid Email or Password");

    }

});