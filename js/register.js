function validateRegister() {
    const message = document.getElementById("registerMessage");
    message.textContent = "Registration is not connected in this fixed-account demo. Use one of the four demo accounts shown on the login page.";
    message.className = "message info";
    return false;
}

function clearRegisterErrors() {
    const message = document.getElementById("registerMessage");
    if (message) {
        message.textContent = "";
        message.className = "message";
    }
}
