function showLoginMessage(text, type) {
    const message = document.getElementById("loginMessage");
    if (!message) return;

    message.textContent = text;
    message.className = "message " + type;
}

function validateLogin() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const remember = document.getElementById("remember").checked;

    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("roleError").textContent = "";

    if (!email || !password || !role) {
        if (!email) document.getElementById("emailError").textContent = "Enter your email address.";
        if (!password) document.getElementById("passwordError").textContent = "Enter your password.";
        if (!role) document.getElementById("roleError").textContent = "Select your login role.";
        return false;
    }

    const account = DEMO_ACCOUNTS.find(item =>
        item.email.toLowerCase() === email &&
        item.password === password &&
        item.role === role
    );

    if (!account) {
        showLoginMessage(
            "Invalid email, password or login role. Check the demo account details and try again.",
            "error"
        );
        return false;
    }

    const currentUser = {
        email: account.email,
        role: account.role,
        name: account.name,
        initials: account.initials
    };

    localStorage.removeItem(SUPER_SHOP_USER_KEY);
    sessionStorage.removeItem(SUPER_SHOP_USER_KEY);

    if (remember) {
        localStorage.setItem(SUPER_SHOP_USER_KEY, JSON.stringify(currentUser));
    } else {
        sessionStorage.setItem(SUPER_SHOP_USER_KEY, JSON.stringify(currentUser));
    }

    window.location.href = account.dashboard;
    return false;
}

function togglePassword() {
    const password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

function clearLoginErrors() {
    ["emailError", "passwordError", "roleError"].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = "";
    });

    const message = document.getElementById("loginMessage");
    if (message) {
        message.textContent = "";
        message.className = "message";
    }
}
