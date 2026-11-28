function readStoredArray(key) {
    try {
        const saved = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function downloadTextFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    /* Delay revoking the temporary URL so the browser can begin the download. */
    window.setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
}

function showExportMessage(elementId, text) {
    const message = document.getElementById(elementId);
    if (!message) return;

    message.textContent = text;
    message.className = "notice success";
}

function createDemoBackup() {
    const backup = {
        exportedAt: new Date().toISOString(),
        note: "Front-end demo backup. This file contains browser demo data only.",
        users: readStoredArray("superShopAdminUsers"),
        auditLogs: readStoredArray("superShopAuditLogs")
    };

    downloadTextFile(
        "supershop-demo-backup.json",
        JSON.stringify(backup, null, 2),
        "application/json"
    );

    showExportMessage(
        "backupMessage",
        "A JSON file containing the available demo data has been downloaded."
    );
}

function csvCell(value) {
    return '"' + String(value ?? "").replace(/"/g, '""') + '"';
}

function generateDemoReport() {
    const typeElement = document.getElementById("reportType");
    const rangeElement = document.getElementById("dateRange");
    if (!typeElement || !rangeElement) return;

    const type = typeElement.value;
    const range = rangeElement.value;
    const rows = [
        ["Report type", type],
        ["Date range", range],
        ["Generated at", new Date().toLocaleString()],
        ["Note", "Illustrative front-end demo report"]
    ];

    if (type === "User activity") {
        const logs = readStoredArray("superShopAuditLogs");
        rows.push(["Time", "User", "Activity", "Module", "Result"]);
        logs.forEach(log => {
            rows.push([log.time, log.user, log.activity, log.module, log.result]);
        });
    } else if (type === "User accounts") {
        const users = readStoredArray("superShopAdminUsers");
        rows.push(["Name", "Email", "Role", "Status"]);
        users.forEach(user => {
            rows.push([user.name, user.email, user.role, user.status]);
        });
    } else {
        rows.push(
            ["Metric", "Sample value"],
            ["Status", "Demo data only"],
            ["Details", "Connect a backend to generate live business figures"]
        );
    }

    const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const filename = "supershop-" + type.toLowerCase().replace(/\s+/g, "-") + "-report.csv";

    downloadTextFile(filename, "\uFEFF" + csv, "text/csv;charset=utf-8");
    showExportMessage("reportMessage", "Your sample CSV report has been generated and downloaded.");
}
