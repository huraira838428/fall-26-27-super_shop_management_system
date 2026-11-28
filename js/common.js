/* Shared authentication and dashboard behaviour. */
const SUPER_SHOP_USER_KEY = "superShopCurrentUser";

function getCurrentUser() {
    const saved = sessionStorage.getItem(SUPER_SHOP_USER_KEY) ||
        localStorage.getItem(SUPER_SHOP_USER_KEY);

    if (!saved) return null;

    try {
        const user = JSON.parse(saved);
        return user && typeof user === "object" ? user : null;
    } catch (error) {
        return null;
    }
}

function getRootPath() {
    return document.body.dataset.root || "";
}

function getDashboardForRole(role) {
    const paths = {
        Admin: "admin.html",
        Inventory: "inventory/inventory.html",
        Manager: "manager/manager.html",
        Customer: "pos-customer/pos-customer.html"
    };

    return getRootPath() + (paths[role] || "index.html");
}

function logout(loginPath) {
    localStorage.removeItem(SUPER_SHOP_USER_KEY);
    sessionStorage.removeItem(SUPER_SHOP_USER_KEY);
    window.location.href = loginPath || (getRootPath() + "index.html");
}

function requireLogin(requiredRole) {
    const user = getCurrentUser();

    if (!user) {
        window.location.replace(getRootPath() + "index.html");
        return false;
    }

    if (requiredRole && user.role !== requiredRole) {
        alert("You do not have permission to open this page.");
        window.location.replace(getDashboardForRole(user.role));
        return false;
    }

    return true;
}

function updateUserDetails() {
    const user = getCurrentUser();
    if (!user) return;

    const fullName = typeof user.name === "string" ? user.name : "Shop User";
    const firstName = fullName.trim().split(/\s+/)[0] || "User";

    document.querySelectorAll("[data-user-name]").forEach(element => {
        element.textContent = fullName;
    });

    document.querySelectorAll("[data-user-role]").forEach(element => {
        element.textContent = user.role || "Account";
    });

    document.querySelectorAll("[data-user-initials]").forEach(element => {
        element.textContent = user.initials || "SS";
    });

    document.querySelectorAll("[data-user-greeting]").forEach(element => {
        element.textContent = firstName;
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const requiredRole = document.body.dataset.requiredRole;

    if (document.body.dataset.protected === "true" || requiredRole) {
        if (!requireLogin(requiredRole || null)) return;
    }

    updateUserDetails();

    const dateElement = document.getElementById("dashboardDate");
    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }).toUpperCase();
    }

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }
});
