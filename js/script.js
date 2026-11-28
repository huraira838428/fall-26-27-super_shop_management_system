/* Small shared page-specific updates for the supplied dashboard pages. */
document.addEventListener("DOMContentLoaded", function () {
    const totalElement = document.getElementById("adminUserTotal");

    if (totalElement) {
        try {
            const saved = JSON.parse(localStorage.getItem("superShopAdminUsers"));
            const users = Array.isArray(saved) ? saved : null;
            totalElement.textContent = users ? users.length : 3;
        } catch (error) {
            totalElement.textContent = "3";
        }
    }

    document.querySelectorAll("[data-filter-table]").forEach(input => {
        input.addEventListener("input", function () {
            const table = document.querySelector(input.dataset.filterTable);
            if (!table) return;

            const query = input.value.toLowerCase();
            table.querySelectorAll("tbody tr").forEach(row => {
                row.classList.toggle("hidden", !row.textContent.toLowerCase().includes(query));
            });
        });
    });

    document.querySelectorAll("[data-demo-form]").forEach(form => {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const message = form.querySelector("[data-form-message]");

            if (message) {
                message.textContent = form.dataset.success || "Your request was recorded in this demo interface.";
                message.className = "notice success";
            }

            if (form.dataset.reset === "true") form.reset();
        });
    });
});
