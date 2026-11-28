const AUDIT_LOGS_KEY = "superShopAuditLogs";

function readAuditLogs() {
    try {
        const saved = JSON.parse(localStorage.getItem(AUDIT_LOGS_KEY));
        return Array.isArray(saved) ? saved : DEFAULT_AUDIT_LOGS.slice();
    } catch (error) {
        return DEFAULT_AUDIT_LOGS.slice();
    }
}

function renderAuditLogs() {
    const body = document.getElementById("auditTableBody");
    if (!body) return;

    const logs = readAuditLogs();
    body.innerHTML = "";

    logs.forEach(log => {
        const row = document.createElement("tr");

        [log.time, log.user, log.activity, log.module].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const resultCell = document.createElement("td");
        const tag = document.createElement("span");
        tag.className = log.result === "Success" ? "tag" : "tag low";
        tag.textContent = log.result || "Unknown";
        resultCell.appendChild(tag);
        row.appendChild(resultCell);
        body.appendChild(row);
    });

    if (!logs.length) {
        body.innerHTML = '<tr><td colspan="5" class="empty-state">No audit records are available.</td></tr>';
    }

    const count = document.getElementById("auditCount");
    if (count) count.textContent = logs.length;
}

function clearAuditLogs() {
    if (!confirm("Clear all sample audit records from this browser?")) return;

    localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify([]));
    renderAuditLogs();
}

document.addEventListener("DOMContentLoaded", function () {
    if (!localStorage.getItem(AUDIT_LOGS_KEY)) {
        localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify(DEFAULT_AUDIT_LOGS));
    }
    renderAuditLogs();
});
