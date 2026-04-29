const correctUsername = "Diya";
const correctPassword = "2003";

function resetState() {
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");
    const message = document.getElementById("message");
    const heart = document.getElementById("heart");
    const loginBox = document.getElementById("loginBox");
    const stars = document.querySelectorAll(".star");

    userError.textContent = "";
    passError.textContent = "";
    message.textContent = "";

    username.classList.remove("input-error", "input-success");
    password.classList.remove("input-error", "input-success");

    heart.classList.remove("heart-success", "heart-broken");
    loginBox.classList.remove("shake-box");

    stars.forEach(star => {
        star.classList.remove("star-show");
    });
}

function checkLogin() {
    resetState();

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");
    const message = document.getElementById("message");
    const heart = document.getElementById("heart");
    const loginBox = document.getElementById("loginBox");
    const stars = document.querySelectorAll(".star");

    let isValid = true;

    // Username validation
    if (username.value.trim() === "") {
        userError.textContent = "Username is required";
        username.classList.add("input-error");
        isValid = false;
    } else if (username.value.trim().length < 3) {
        userError.textContent = "Username must be at least 3 characters";
        username.classList.add("input-error");
        isValid = false;
    } else {
        username.classList.add("input-success");
    }

    // Password validation
    if (password.value.trim() === "") {
        passError.textContent = "Password is required";
        password.classList.add("input-error");
        isValid = false;
    } else if (password.value.trim().length < 4) {
        passError.textContent = "Password must be at least 4 characters";
        password.classList.add("input-error");
        isValid = false;
    } else {
        password.classList.add("input-success");
    }

    if (!isValid) {
        heart.classList.add("heart-broken");
        loginBox.classList.add("shake-box");
        message.textContent = "Please fill the fields correctly";
        message.style.color = "#fca5a5";
        return;
    }

    if (
        username.value.trim() === correctUsername &&
        password.value.trim() === correctPassword
    ) {
        heart.classList.add("heart-success");
        stars.forEach(star => {
            star.classList.add("star-show");
        });

        message.textContent = "Access Granted";
        message.style.color = "#86efac";
    } else {
        heart.classList.add("heart-broken");
        loginBox.classList.add("shake-box");
        message.textContent = "Incorrect Username or Password";
        message.style.color = "#fca5a5";
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkLogin();
    }
});