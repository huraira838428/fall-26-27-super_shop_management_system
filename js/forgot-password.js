function validateForgotPassword() {
    const message = document.getElementById("forgotMessage");
    message.textContent = "Password recovery is not connected in this front-end demo. Use the demo credentials on the login page.";
    message.className = "message info";
    return false;
}

function clearForgotErrors() {
    const message = document.getElementById("forgotMessage");
    if (message) {
        message.textContent = "";
        message.className = "message";
    }
}
