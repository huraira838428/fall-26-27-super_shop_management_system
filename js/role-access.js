const ADMIN_USERS_KEY = "superShopAdminUsers";

function readAdminUsers() {
    try {
        const saved = JSON.parse(localStorage.getItem(ADMIN_USERS_KEY));
        return Array.isArray(saved) ? saved : DEFAULT_ADMIN_USERS.slice();
    } catch (error) {
        return DEFAULT_ADMIN_USERS.slice();
    }
}

function saveAdminUsers(users) {
    localStorage.setItem(ADMIN_USERS_KEY, JSON.stringify(users));
}

function renderAdminUsers() {
    const body = document.getElementById("userTableBody");
    if (!body) return;

    const users = readAdminUsers();
    body.innerHTML = "";

    users.forEach((user, index) => {
        const row = document.createElement("tr");
        const statusClass = user.status === "Active" ? "tag" : "tag low";

        [user.name, user.email, user.role].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = statusClass;
        status.textContent = user.status || "Unknown";
        statusCell.appendChild(status);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "button-danger";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            const latestUsers = readAdminUsers();
            const targetIndex = latestUsers.findIndex(item => item.email === user.email);
            if (targetIndex === -1) return;

            latestUsers.splice(targetIndex, 1);
            saveAdminUsers(latestUsers);
            renderAdminUsers();
        });

        actionCell.appendChild(removeButton);
        row.appendChild(actionCell);
        body.appendChild(row);
    });

    if (users.length === 0) {
        body.innerHTML = '<tr><td colspan="5" class="empty-state">No user accounts have been added.</td></tr>';
    }

    const count = document.getElementById("userCount");
    if (count) count.textContent = users.length;
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("userForm");
    if (!form) return;

    if (!localStorage.getItem(ADMIN_USERS_KEY)) {
        saveAdminUsers(DEFAULT_ADMIN_USERS.slice());
    }
    renderAdminUsers();

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("newName").value.trim();
        const email = document.getElementById("newEmail").value.trim().toLowerCase();
        const role = document.getElementById("newRole").value;
        const status = document.getElementById("newStatus").value;
        const message = document.getElementById("userFormMessage");
        const users = readAdminUsers();

        if (users.some(user => user.email.toLowerCase() === email)) {
            message.textContent = "A user with this email already exists in the demo list.";
            message.className = "notice error";
            return;
        }

        users.push({ name, email, role, status });
        saveAdminUsers(users);
        form.reset();

        message.textContent = "User added to the local demo list. This does not create a login credential.";
        message.className = "notice success";
        renderAdminUsers();
    });
});
