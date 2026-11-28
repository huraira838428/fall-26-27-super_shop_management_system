SUPERSHOP - CORRECTED FRONT-END PROJECT
======================================

PAGE STRUCTURE
--------------
- index.html: Login page (email, password, role, remember me).
- admin.html: Main SuperShop dashboard / overview after Admin login.
- register.html: Registration information page (demo message only).
- forgot-password.html: Password recovery information page (demo message only).
- admin-control.html: Admin Control Center (user access, audit, backup modules).
- role-access.html: Example user and role records.
- audit-security.html: Sample audit log.
- backup-reports.html: JSON demo backup and CSV reports.
- css/admin-style.css: Shared green dashboard and authentication stylesheet.
- js/: Login, demo data, shared access checks, role access, audit, backup and report scripts.

HOW TO RUN
----------
1. Extract this ZIP file.
2. Open the extracted project folder in VS Code.
3. Run index.html using Live Server.
4. Sign in with one of the fixed demo accounts below.

DEMO ACCOUNTS
-------------
Admin:     admin@supershop.com       / Admin@123
Inventory: inventory@supershop.com  / inventory@123
Manager:   manager@supershop.com    / manager@123
Customer:  customer@supershop.com   / customer@123

ROUTING
-------
- Admin login opens admin.html (the main dashboard).
- The Admin Control Center is available at admin-control.html.
- Logging out or opening a protected page without a login returns to index.html.
- Register and Forgot Password links also return to index.html.

SHARED DESIGN FOR OTHER MODULE DASHBOARDS
------------------------------------------
The manager, inventory and pos-customer HTML pages were not included in the
source package supplied for this correction. Their links remain in the main
dashboard for integration with those existing modules. To use this same CSS
in a nested module page, put this in the page head:

<link rel="stylesheet" href="../css/admin-style.css">

Use matching shared classes where applicable: app-shell, sidebar, brand,
nav-link, main-content, topbar, panel, metric-card, form-grid, table-wrap,
and footer. Keep each module's own page content and scripts.

DEMO LIMITATIONS
---------------
- Authentication uses fixed demo accounts in js/data.js; there is no server.
- Registration and password recovery only show an explanatory message.
- Role Access edits a browser-side example list; it does not create login
  credentials.
- User and audit records are stored in localStorage and can be edited or
  cleared by the browser user.
- JSON backup contains browser demo records only; reports are illustrative.
- Do not use demo passwords or localStorage authentication in production.

IMPORTANT
---------
Run the project from this root folder using Live Server and keep the same
localhost address/port. Browser localStorage and sessionStorage are scoped to
the site origin.
