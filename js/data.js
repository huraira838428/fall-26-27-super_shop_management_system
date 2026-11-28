/* Fixed front-end demo accounts. Do not use real passwords in a production site. */
const DEMO_ACCOUNTS = [
    {
        email: "admin@supershop.com",
        password: "Admin@123",
        role: "Admin",
        name: "Admin User",
        initials: "AD",
        dashboard: "admin.html"
    },
    {
        email: "inventory@supershop.com",
        password: "inventory@123",
        role: "Inventory",
        name: "Inventory User",
        initials: "IN",
        dashboard: "inventory/inventory.html"
    },
    {
        email: "manager@supershop.com",
        password: "manager@123",
        role: "Manager",
        name: "Store Manager",
        initials: "SM",
        dashboard: "manager/manager.html"
    },
    {
        email: "customer@supershop.com",
        password: "customer@123",
        role: "Customer",
        name: "Customer User",
        initials: "CU",
        dashboard: "pos-customer/pos-customer.html"
    }
];

const DEFAULT_ADMIN_USERS = [
    { name: "Tanvir Hasan", email: "tanvir@example.com", role: "Manager", status: "Active" },
    { name: "Farzana Akter", email: "farzana@example.com", role: "Customer", status: "Active" },
    { name: "Rafi Islam", email: "rafi@example.com", role: "Inventory", status: "Pending" }
];

const DEFAULT_AUDIT_LOGS = [
    { time: "10:42 AM", user: "Tanvir Hasan", activity: "Updated product price", module: "Inventory", result: "Success" },
    { time: "10:31 AM", user: "Admin User", activity: "Created user account", module: "Admin", result: "Success" },
    { time: "09:58 AM", user: "Unknown user", activity: "Failed sign-in", module: "Authentication", result: "Blocked" },
    { time: "09:24 AM", user: "Store Manager", activity: "Viewed sales summary", module: "Manager", result: "Success" }
];
