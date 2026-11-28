
// SUPER SHOP MANAGEMENT SYSTEM JAVASCRIPT

// Employee Task Tracker
const taskForm = document.querySelector("[data-demo-form]");

if (taskForm) {
    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const task = taskForm.querySelectorAll("input, select")[0].value;
        const employee = taskForm.querySelectorAll("input, select")[1].value;
        const date = taskForm.querySelectorAll("input, select")[2].value;
        const priority = taskForm.querySelectorAll("input, select")[3].value;

        if (!task || !employee || !date || !priority) {
            alert("Please fill all fields!");
            return;
        }

        const table = document.querySelector(".data-table tbody");

        if (table) {
            const row = document.createElement("tr");

            [task, employee, date, priority].forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const status = document.createElement("td");
            status.innerHTML = '<span class="tag low">Pending</span>';

            row.appendChild(status);
            table.appendChild(row);
        }

        alert("Task added successfully!");

        taskForm.reset();
    });
}


// Notification Button
const notification = document.querySelector(".icon-btn");

if (notification) {
    notification.addEventListener("click", function () {
        alert("No new notifications!");
    });
}


// Welcome Message
console.log("Welcome to SuperShop Management System!");


// Current Date
const dateElement = document.querySelector(".current-date");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString();
}
