================================================================================
BUILDCON ERP ENTERPRISE SPECIFICATION & COMPLETE INDIVIDUAL ROLE WORKFLOW
Organization: BuildWell Constructions Ltd (orgId: 1)
System Architecture: Next.js 14 App Router + Spring Boot 3.2.0 + MySQL 8.0 Multi-Tenant + FastAPI AI
Official Git Repository: https://github.com/sathiyazenelait-spec/erp_construction.git
================================================================================

TOTAL DOMAINS: 24 Individual Roles (Strictly Separated, Zero Combining)
TOTAL SUBDOMAINS: 253 Functional Sidebar Navigation Items from Actual Codebase

================================================================================
DOMAIN: CHAIRMAN
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY (Route: /chairman)
* COMPONENT / CARD: EXECUTIVE SUMMARY CONTROL CONSOLE
  - UI Display: High-level enterprise summary, Total Projects card, Project Valuation, EBITDA, and Dossier inspection.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE SUMMARY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): COMPANY PORTFOLIO (Route: /chairman/portfolio)
* COMPONENT / CARD: COMPANY PORTFOLIO CONTROL CONSOLE
  - UI Display: All active, delayed, and planning projects with architectural typology, locations, and contract values.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMPANY PORTFOLIO Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/portfolio` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): FINANCIAL COMMAND (Route: /chairman/financial)
* COMPONENT / CARD: FINANCIAL COMMAND CONTROL CONSOLE
  - UI Display: Corporate Cash Flow, P&L, balance sheets, capital reserves, and multi-bank facilities.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FINANCIAL COMMAND Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Triggered automatically upon milestone completion or dispatched ad-hoc by Project Manager to site engineers, QS, procurement, and finance officers.
    2. Database Tables & Specific MySQL Columns: MySQL `pm_command_tasks` (`id`, `project_id`, `title`, `assigned_to_role`, `assigned_user_id`, `status`, `completed_at`, `organization_id`).
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/financial` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): SALES & OPPORTUNITIES (Route: /chairman/sales)
* COMPONENT / CARD: SALES & OPPORTUNITIES CONTROL CONSOLE
  - UI Display: Enterprise order book, quarterly sales bookings, CRM velocity, and high-value developer deals.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SALES & OPPORTUNITIES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/sales` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): CLIENT INSIGHTS (Route: /chairman/clients)
* COMPONENT / CARD: CLIENT INSIGHTS CONTROL CONSOLE
  - UI Display: Key client developer relationships (Brigade, Prestige), ratings, unbilled WIP, and payment punctuality.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CLIENT INSIGHTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Property buyer logs into customer portal to view real-time construction stage photos, download RERA receipts, or schedule snagging walkthroughs.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/clients` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): WORKFORCE ANALYSIS (Route: /chairman/workforce)
* COMPONENT / CARD: WORKFORCE ANALYSIS CONTROL CONSOLE
  - UI Display: Macro labor gang headcount, trade distribution (Carpenters, Bar Benders, Masons), and productivity index.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WORKFORCE ANALYSIS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Daily worker gate turnstile check-in via facial recognition or optical fingerprint biometric edge scanners transmitting real-time clock-in telemetry.
    2. Database Tables & Specific MySQL Columns: MySQL `biometric_punches` (`worker_id`, `project_id`, `punch_time`, `punch_type`), `workers` (`name`, `trade`, `daily_wage`, `aadhaar_hash`).
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/workforce` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY CENTER (Route: /chairman/safety)
* COMPONENT / CARD: SAFETY CENTER CONTROL CONSOLE
  - UI Display: Enterprise EHS safety audits, Zero Lost Time Injury (LTI) records, and site compliance passports.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/safety` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): BOARD APPROVALS (Route: /chairman/approvals)
* COMPONENT / CARD: BOARD APPROVALS CONTROL CONSOLE
  - UI Display: High-value CapEx requests > ₹5 Lakhs, heavy equipment acquisition, and subcontractor overrides.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BOARD APPROVALS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Operational threshold reached (e.g., PO > ₹5 Lakhs, Pour Card ready for concrete batching, or Subcontractor Progress Claim submitted for payment).
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/approvals` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Unlocks the transaction for accounts disbursal, sends automated push notification to site engineer, and logs CDC audit trail.

SUBDOMAIN (SIDEBAR): BOARD REPORTS (Route: /chairman/board)
* COMPONENT / CARD: BOARD REPORTS CONTROL CONSOLE
  - UI Display: Consolidated monthly performance reports, board directives, and executive minutes.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BOARD REPORTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/board` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): AI EXECUTIVE ASSISTANT (Route: /chairman/ai)
* COMPONENT / CARD: AI EXECUTIVE ASSISTANT CONTROL CONSOLE
  - UI Display: AI Monte Carlo schedule simulation, predictive delay hotspots, and automated strategic directives.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI EXECUTIVE ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): STRATEGIC PLANNING (Route: /chairman/strategy)
* COMPONENT / CARD: STRATEGIC PLANNING CONTROL CONSOLE
  - UI Display: Annual expansion roadmaps, corporate margin targets, and regional diversification.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: STRATEGIC PLANNING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/strategy` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): INVESTMENT TRACKER (Route: /chairman/investments)
* COMPONENT / CARD: INVESTMENT TRACKER CONTROL CONSOLE
  - UI Display: Capital expenditure tracking, JV equity ratios, land acquisition funds, and ROI monitoring.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INVESTMENT TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/investments` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SUBSCRIPTION (Route: /chairman/subscription)
* COMPONENT / CARD: SUBSCRIPTION CONTROL CONSOLE
  - UI Display: Enterprise SaaS tenant license, tier management, module entitlements, and billing renewals.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SUBSCRIPTION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/subscription` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): COMMUNICATION & TICKETS (Route: /chairman/communication)
* COMPONENT / CARD: COMMUNICATION & TICKETS CONTROL CONSOLE
  - UI Display: High-priority executive escalations, site grievances, and board-level intervention requests.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMMUNICATION & TICKETS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/communication` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): FORGOT PASSWORDS (Route: /chairman/forgot-passwords)
* COMPONENT / CARD: FORGOT PASSWORDS CONTROL CONSOLE
  - UI Display: Corporate executive credential recovery and security token resets.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FORGOT PASSWORDS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/forgot-passwords` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /chairman/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Organization profile, logo, multi-tenant preferences, and executive notification rules.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ChairmanController` serves `GET/POST /chairman/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: MANAGING DIRECTOR (MD)
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD (Route: /md)
* COMPONENT / CARD: DASHBOARD CONTROL CONSOLE
  - UI Display: Executive command summary, total contract value, active sites, and corporate burn rate.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DASHBOARD Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): EXECUTIVE COMMAND (Route: /md/executive)
* COMPONENT / CARD: EXECUTIVE COMMAND CONTROL CONSOLE
  - UI Display: Corporate portfolio valuation, cash velocity modeling, and 60/90/180-day liquidity runways.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE COMMAND Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Triggered automatically upon milestone completion or dispatched ad-hoc by Project Manager to site engineers, QS, procurement, and finance officers.
    2. Database Tables & Specific MySQL Columns: MySQL `pm_command_tasks` (`id`, `project_id`, `title`, `assigned_to_role`, `assigned_user_id`, `status`, `completed_at`, `organization_id`).
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): DEPARTMENT PERFORMANCE (Route: /md/departments)
* COMPONENT / CARD: DEPARTMENT PERFORMANCE CONTROL CONSOLE
  - UI Display: Cross-departmental KPIs across Engineering, Finance, Procurement, HR, and Sales.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DEPARTMENT PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/departments` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROJECTS COMMAND CENTER (Route: /md/projects)
* COMPONENT / CARD: PROJECTS COMMAND CENTER CONTROL CONSOLE
  - UI Display: Multi-site command matrix, CPM critical path milestones, and project manager performance.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECTS COMMAND CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/projects` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): FINANCIAL OVERVIEW (Route: /md/financial)
* COMPONENT / CARD: FINANCIAL OVERVIEW CONTROL CONSOLE
  - UI Display: Unbilled WIP vs billed revenue, accounts receivables aging, and operational EBITDA.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FINANCIAL OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/financial` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SALES & BUSINESS PIPELINE (Route: /md/sales)
* COMPONENT / CARD: SALES & BUSINESS PIPELINE CONTROL CONSOLE
  - UI Display: Bidding win rates, commercial proposals pipeline, and high-value LOI conversions.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SALES & BUSINESS PIPELINE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/sales` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CLIENT MANAGEMENT (Route: /md/clients)
* COMPONENT / CARD: CLIENT MANAGEMENT CONTROL CONSOLE
  - UI Display: Top developer accounts, RERA compliance status, and escrow account surplus monitoring.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CLIENT MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Property buyer logs into customer portal to view real-time construction stage photos, download RERA receipts, or schedule snagging walkthroughs.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/clients` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RESOURCE MANAGEMENT (Route: /md/resources)
* COMPONENT / CARD: RESOURCE MANAGEMENT CONTROL CONSOLE
  - UI Display: Enterprise plant and machinery utilization, heavy crane logistics, and transit mixer fleets.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RESOURCE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/resources` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROCUREMENT OVERVIEW (Route: /md/procurement)
* COMPONENT / CARD: PROCUREMENT OVERVIEW CONTROL CONSOLE
  - UI Display: Rolling raw material stock status, major supplier contracts, and price hedging.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROCUREMENT OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/procurement` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY & COMPLIANCE (Route: /md/safety)
* COMPONENT / CARD: SAFETY & COMPLIANCE CONTROL CONSOLE
  - UI Display: Group EHS ratings, labor welfare statutory compliance (ESI/PF), and site safety passports.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY & COMPLIANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/safety` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RISK MANAGEMENT (Route: /md/risk)
* COMPONENT / CARD: RISK MANAGEMENT CONTROL CONSOLE
  - UI Display: Predictive delay matrix, subcontractor default risks, and monsoon preparation buffers.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RISK MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/risk` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): APPROVALS CENTER (Route: /md/approvals)
* COMPONENT / CARD: APPROVALS CENTER CONTROL CONSOLE
  - UI Display: Executive sign-offs for large commercial contracts, joint ventures, and capital investments.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: APPROVALS CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Operational threshold reached (e.g., PO > ₹5 Lakhs, Pour Card ready for concrete batching, or Subcontractor Progress Claim submitted for payment).
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/approvals` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Unlocks the transaction for accounts disbursal, sends automated push notification to site engineer, and logs CDC audit trail.

SUBDOMAIN (SIDEBAR): AI BUSINESS ASSISTANT (Route: /md/ai)
* COMPONENT / CARD: AI BUSINESS ASSISTANT CONTROL CONSOLE
  - UI Display: Predictive cashflow modeling, automated tender profitability analysis, and market intelligence.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI BUSINESS ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): REPORTS CENTER (Route: /md/reports)
* COMPONENT / CARD: REPORTS CENTER CONTROL CONSOLE
  - UI Display: Consolidated multi-project P&L, audited balance sheets, and statutory filings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: REPORTS CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/reports` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /md/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Corporate governance parameters, approval matrix thresholds, and notification routing.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ManagingDirectorMdController` serves `GET/POST /md/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: PROJECT DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD (Route: /project-director)
* COMPONENT / CARD: DASHBOARD CONTROL CONSOLE
  - UI Display: Director cockpit, portfolio SPI/CPI benchmarks, and high-priority site alerts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DASHBOARD Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PORTFOLIO OVERVIEW (Route: /project-director/portfolio)
* COMPONENT / CARD: PORTFOLIO OVERVIEW CONTROL CONSOLE
  - UI Display: Multi-site register, client developer accounts, and assigned project managers.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PORTFOLIO OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/portfolio` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): PROJECT MONITORING (Route: /project-director/monitoring)
* COMPONENT / CARD: PROJECT MONITORING CONTROL CONSOLE
  - UI Display: Milestone tracker, physical vs planned progress curve (S-Curve), and CPM critical path.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/monitoring` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PM PERFORMANCE (Route: /project-director/pm)
* COMPONENT / CARD: PM PERFORMANCE CONTROL CONSOLE
  - UI Display: Project manager scorecard, task closure velocity, budget adherence, and site DSR regularity.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PM PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/pm` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): BUDGET MONITORING (Route: /project-director/budget)
* COMPONENT / CARD: BUDGET MONITORING CONTROL CONSOLE
  - UI Display: Budget & Scope Allocator (WBS Cost Centers), cost variance (CV), and spending caps.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BUDGET MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/budget` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RESOURCE ALLOCATION (Route: /project-director/resources)
* COMPONENT / CARD: RESOURCE ALLOCATION CONTROL CONSOLE
  - UI Display: Engineering insights, labor gang balancing across sites, and heavy machinery logistics.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RESOURCE ALLOCATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/resources` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROCUREMENT TRACKING (Route: /project-director/procurement)
* COMPONENT / CARD: PROCUREMENT TRACKING CONTROL CONSOLE
  - UI Display: Major material delivery lead times, steel & cement bulk purchase orders, and supplier SLAs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROCUREMENT TRACKING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/procurement` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): QUALITY CENTER (Route: /project-director/quality)
* COMPONENT / CARD: QUALITY CENTER CONTROL CONSOLE
  - UI Display: Quality inspection checklists, concrete compressive strength trends, and open NCRs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: QUALITY CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/quality` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY MONITORING (Route: /project-director/safety)
* COMPONENT / CARD: SAFETY MONITORING CONTROL CONSOLE
  - UI Display: Site EHS audit results, incident frequency rate, and safety induction completion.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/safety` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RISK CENTER (Route: /project-director/risk)
* COMPONENT / CARD: RISK CENTER CONTROL CONSOLE
  - UI Display: Project risk logs, structural variation claims, and geological foundation uncertainties.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RISK CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/risk` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DELAY MANAGEMENT (Route: /project-director/delays)
* COMPONENT / CARD: DELAY MANAGEMENT CONTROL CONSOLE
  - UI Display: Schedule variance (SV) analysis, delay mitigation recovery schedules, and acceleration orders.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DELAY MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/delays` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CHANGE ORDERS (Route: /project-director/changes)
* COMPONENT / CARD: CHANGE ORDERS CONTROL CONSOLE
  - UI Display: Contractual variations, client scope additions, and revised BOQ approvals.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CHANGE ORDERS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/changes` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): REPORTS & ANALYTICS (Route: /project-director/reports)
* COMPONENT / CARD: REPORTS & ANALYTICS CONTROL CONSOLE
  - UI Display: Earned Value Management (EVM) reports, monthly progress dossiers, and client status decks.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: REPORTS & ANALYTICS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/reports` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): AI PROJECT ASSISTANT (Route: /project-director/ai)
* COMPONENT / CARD: AI PROJECT ASSISTANT CONTROL CONSOLE
  - UI Display: AI schedule forecasting, automated delay cause identification, and resource optimization.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI PROJECT ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /project-director/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Project director preferences, baseline schedule lockdown rules, and variance tolerances.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectDirectorController` serves `GET/POST /project-director/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: BUSINESS DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD (Route: /business-director)
* COMPONENT / CARD: DASHBOARD CONTROL CONSOLE
  - UI Display: Commercial growth command center, annual revenue target tracking, and tender win rate.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DASHBOARD Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEADS MANAGEMENT (Route: /business-director/leads)
* COMPONENT / CARD: LEADS MANAGEMENT CONTROL CONSOLE
  - UI Display: High-value developer inquiries, land joint-development proposals, and institutional leads.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEADS MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/leads` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): OPPORTUNITIES (Route: /business-director/opportunities)
* COMPONENT / CARD: OPPORTUNITIES CONTROL CONSOLE
  - UI Display: Active commercial opportunities, deal stages, probability weighting, and pipeline value.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OPPORTUNITIES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/opportunities` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): TENDERS (Route: /business-director/tenders)
* COMPONENT / CARD: TENDERS CONTROL CONSOLE
  - UI Display: Client RFP submissions, tender initializers, bidding desk, and Earnest Money Deposit (EMD) records.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TENDERS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/tenders` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CLIENTS & CRM (Route: /business-director/crm)
* COMPONENT / CARD: CLIENTS & CRM CONTROL CONSOLE
  - UI Display: Developer relationship registry, executive contacts, past project ratings, and credit reliability.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CLIENTS & CRM Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/crm` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MARKETING ANALYTICS (Route: /business-director/marketing)
* COMPONENT / CARD: MARKETING ANALYTICS CONTROL CONSOLE
  - UI Display: Corporate brand visibility, commercial campaign conversions, and developer reach.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MARKETING ANALYTICS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/marketing` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SALES PIPELINE (Route: /business-director/pipeline)
* COMPONENT / CARD: SALES PIPELINE CONTROL CONSOLE
  - UI Display: Multi-site commercial space booking velocity, pre-sales revenue, and payment realization.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SALES PIPELINE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/pipeline` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROPOSALS (Route: /business-director/proposals)
* COMPONENT / CARD: PROPOSALS CONTROL CONSOLE
  - UI Display: Commercial contracts, tender bids, joint venture drafts, and fee proposal builders.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROPOSALS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/proposals` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): COMPETITOR ANALYSIS (Route: /business-director/competitor)
* COMPONENT / CARD: COMPETITOR ANALYSIS CONTROL CONSOLE
  - UI Display: Market intelligence, competitor bidding rates per sq.ft, and regional tender trends.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMPETITOR ANALYSIS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/competitor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): REPORTS & ANALYTICS (Route: /business-director/reports)
* COMPONENT / CARD: REPORTS & ANALYTICS CONTROL CONSOLE
  - UI Display: Order book growth charts, quarterly revenue projections, and customer acquisition costs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: REPORTS & ANALYTICS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/reports` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): AI SALES ASSISTANT (Route: /business-director/ai)
* COMPONENT / CARD: AI SALES ASSISTANT CONTROL CONSOLE
  - UI Display: AI tender bid win probability estimation, pricing optimization, and RFP response drafting.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI SALES ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): TARGETS & INCENTIVES (Route: /business-director/targets)
* COMPONENT / CARD: TARGETS & INCENTIVES CONTROL CONSOLE
  - UI Display: Quarterly sales quotas, business development incentives, and commission structures.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TARGETS & INCENTIVES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/targets` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): TEAM PERFORMANCE (Route: /business-director/team)
* COMPONENT / CARD: TEAM PERFORMANCE CONTROL CONSOLE
  - UI Display: Sales team activity metrics, client meeting logs, and proposal conversion ratios.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TEAM PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/team` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /business-director/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Commercial terms templates, standard contract clauses, and commission tier settings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `BusinessDirectorController` serves `GET/POST /business-director/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: PROJECT MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY (Route: /project-manager)
* COMPONENT / CARD: EXECUTIVE SUMMARY CONTROL CONSOLE
  - UI Display: Executive Summary Dossier, Project Value (₹58.1 Cr), Progress (62%), Budget (56%), Margin (18%), Delay Risk (Low).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE SUMMARY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROJECT COMMAND CENTER (Route: /project-manager)
* COMPONENT / CARD: PROJECT COMMAND CENTER CONTROL CONSOLE
  - UI Display: Interactive Command Tasks Ledger (Meenakshi QS, Venkatesh Procurement, Karthick QC, Ramesh Finance) with Proceed All Tasks.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT COMMAND CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): PROJECT TIMELINE (Route: /project-manager)
* COMPONENT / CARD: PROJECT TIMELINE CONTROL CONSOLE
  - UI Display: Detailed Gantt schedule, milestone handover dates, and activity dependencies.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT TIMELINE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): BUDGET MONITORING (Route: /project-manager)
* COMPONENT / CARD: BUDGET MONITORING CONTROL CONSOLE
  - UI Display: Project Budget Burn MTD Area Chart (Month 1-4 Budget vs Actual Spend).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BUDGET MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CLIENT MANAGEMENT (Route: /project-manager)
* COMPONENT / CARD: CLIENT MANAGEMENT CONTROL CONSOLE
  - UI Display: Client communications, demand note status, progress meeting minutes, and inspections.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CLIENT MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Property buyer logs into customer portal to view real-time construction stage photos, download RERA receipts, or schedule snagging walkthroughs.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): BOQ TRACKING (Route: /project-manager)
* COMPONENT / CARD: BOQ TRACKING CONTROL CONSOLE
  - UI Display: Bill of Quantities tracking, executed quantities vs tender limits, and deviation alerts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BOQ TRACKING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROGRESS MONITORING (Route: /project-manager)
* COMPONENT / CARD: PROGRESS MONITORING CONTROL CONSOLE
  - UI Display: Progress Claim Builder for client monthly RA bills and physical completion curves.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROGRESS MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SUBCONTRACTOR MANAGEMENT (Route: /project-manager)
* COMPONENT / CARD: SUBCONTRACTOR MANAGEMENT CONTROL CONSOLE
  - UI Display: Subcontractor Progress Ratings (Concrete Specialist 100%, MEP Voltech 92%, Interior Finisher 88%).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SUBCONTRACTOR MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Subcontractor completes daily structural execution (shuttering, rebar tying, slab casting) and submits measurement sheet for QS certification.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CHANGE ORDERS (Route: /project-manager)
* COMPONENT / CARD: CHANGE ORDERS CONTROL CONSOLE
  - UI Display: Variation requests, extra-item rate approvals, and revised schedule impacts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CHANGE ORDERS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RISK CENTER (Route: /project-manager)
* COMPONENT / CARD: RISK CENTER CONTROL CONSOLE
  - UI Display: Daily site risks, weather impacts, critical path disruptions, and mitigation logs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RISK CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DOCUMENT CONTROL (Route: /project-manager)
* COMPONENT / CARD: DOCUMENT CONTROL CONTROL CONSOLE
  - UI Display: Good For Construction (GFC) drawing vault, architectural transmittals, and revision control.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DOCUMENT CONTROL Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): APPROVAL CENTER (Route: /project-manager)
* COMPONENT / CARD: APPROVAL CENTER CONTROL CONSOLE
  - UI Display: Pour Card approvals, Purchase Requisitions > 50 MT, and Subcontractor bill endorsements.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: APPROVAL CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Operational threshold reached (e.g., PO > ₹5 Lakhs, Pour Card ready for concrete batching, or Subcontractor Progress Claim submitted for payment).
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Unlocks the transaction for accounts disbursal, sends automated push notification to site engineer, and logs CDC audit trail.

SUBDOMAIN (SIDEBAR): PRE-PROJECT AI ESTIMATOR (Route: /project-manager)
* COMPONENT / CARD: PRE-PROJECT AI ESTIMATOR CONTROL CONSOLE
  - UI Display: AI preliminary cost and duration estimation based on historical project parameters.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PRE-PROJECT AI ESTIMATOR Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI PROJECT ASSISTANT (Route: /project-manager)
* COMPONENT / CARD: AI PROJECT ASSISTANT CONTROL CONSOLE
  - UI Display: AI assistant for drafting site notices, predicting material shortages, and labor gang optimization.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI PROJECT ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEAVE REQUESTS (Route: /project-manager)
* COMPONENT / CARD: LEAVE REQUESTS CONTROL CONSOLE
  - UI Display: Site engineer and supervisor leave applications with handover delegate assignments.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAVE REQUESTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /project-manager)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Project specific threshold parameters, notification frequencies, and site working hours.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProjectManagerController` serves `GET/POST /project-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: CONSTRUCTION MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD (Route: /construction-manager)
* COMPONENT / CARD: DASHBOARD CONTROL CONSOLE
  - UI Display: Field execution overview, active work zones, pouring schedule, and daily labor turnout.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DASHBOARD Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROJECT PROGRESS (Route: /construction-manager/project-progress)
* COMPONENT / CARD: PROJECT PROGRESS CONTROL CONSOLE
  - UI Display: Zone-wise physical execution progress, structural floor slab cycles, and masonry milestones.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT PROGRESS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/project-progress` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SITE MONITORING (Route: /construction-manager/site-monitoring)
* COMPONENT / CARD: SITE MONITORING CONTROL CONSOLE
  - UI Display: Live site CCTV camera telemetry, drone aerial surveys, and work zone status.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SITE MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/site-monitoring` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RESOURCE MANAGEMENT (Route: /construction-manager/resource-management)
* COMPONENT / CARD: RESOURCE MANAGEMENT CONTROL CONSOLE
  - UI Display: Batching plant utilization, transit mixer tracking, mobile boom placers, and tower cranes.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RESOURCE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/resource-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LABOUR PRODUCTIVITY (Route: /construction-manager/labour-productivity)
* COMPONENT / CARD: LABOUR PRODUCTIVITY CONTROL CONSOLE
  - UI Display: Daily trade output (Masons, Carpenters, Fitters) vs standard CPWD benchmarks.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LABOUR PRODUCTIVITY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/labour-productivity` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MATERIAL TRACKING (Route: /construction-manager/material-tracking)
* COMPONENT / CARD: MATERIAL TRACKING CONTROL CONSOLE
  - UI Display: Daily concrete volume poured, rebar cut-and-bend waste tracking, and cement bag consumption.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MATERIAL TRACKING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/material-tracking` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): EQUIPMENT MONITORING (Route: /construction-manager/equipment-monitoring)
* COMPONENT / CARD: EQUIPMENT MONITORING CONTROL CONSOLE
  - UI Display: Plant & machinery hour-meter readings, diesel consumption logs, and breakdown tickets.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EQUIPMENT MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/equipment-monitoring` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): QUALITY CONTROL (Route: /construction-manager/quality-control)
* COMPONENT / CARD: QUALITY CONTROL CONTROL CONSOLE
  - UI Display: Workmanship quality audits, formwork plumb checks, and cover block placement verification.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: QUALITY CONTROL Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/quality-control` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY CENTER (Route: /construction-manager/safety-center)
* COMPONENT / CARD: SAFETY CENTER CONTROL CONSOLE
  - UI Display: Site safety induction, scaffolding green-tag inspections, and edge barricade compliance.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/safety-center` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROCUREMENT (Route: /construction-manager/procurement)
* COMPONENT / CARD: PROCUREMENT CONTROL CONSOLE
  - UI Display: Immediate site material requisitions, consumable requests (binding wire, nails), and emergency POs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROCUREMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/procurement` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DELAY MANAGEMENT (Route: /construction-manager/delay-management)
* COMPONENT / CARD: DELAY MANAGEMENT CONTROL CONSOLE
  - UI Display: Daily work stoppage causes (rain, power outage, material delay) and catch-up schedules.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DELAY MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/delay-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DAILY SITE REPORTS (Route: /construction-manager/daily-site-reports)
* COMPONENT / CARD: DAILY SITE REPORTS CONTROL CONSOLE
  - UI Display: Master DSR review console, shift handovers, and supervisor daily log certifications.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DAILY SITE REPORTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/daily-site-reports` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): AI CONSTRUCTION ASSISTANT (Route: /construction-manager/ai)
* COMPONENT / CARD: AI CONSTRUCTION ASSISTANT CONTROL CONSOLE
  - UI Display: AI vision inference review, honeycombing detection, and formwork striking time predictions.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI CONSTRUCTION ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /construction-manager/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Work zone configurations, shift timings, and machinery maintenance schedules.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ConstructionManagerController` serves `GET/POST /construction-manager/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: SITE MANAGEMENT / SITE SUPERVISOR
================================================================================

SUBDOMAIN (SIDEBAR): DAILY LOGS (Route: /site-management)
* COMPONENT / CARD: DAILY LOGS CONTROL CONSOLE
  - UI Display: Daily Site Report (DSR) submission form, weather, shift work executed, and concrete volume poured.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DAILY LOGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DRAWINGS & BLUEPRINTS (Route: /site-management)
* COMPONENT / CARD: DRAWINGS & BLUEPRINTS CONTROL CONSOLE
  - UI Display: On-site GFC blueprint viewer, reinforcement detail sheets, and structural section cuts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DRAWINGS & BLUEPRINTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY AUDITS (Route: /site-management)
* COMPONENT / CARD: SAFETY AUDITS CONTROL CONSOLE
  - UI Display: Job-site safety inspections, daily toolbox talk logs, and hazard identification.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY AUDITS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PRODUCTIVITY INDEX (Route: /site-management)
* COMPONENT / CARD: PRODUCTIVITY INDEX CONTROL CONSOLE
  - UI Display: Gang productivity records, mason-day output, and labor gang deployment sheets.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PRODUCTIVITY INDEX Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ON-SITE MATERIALS REQUEST (Route: /site-management)
* COMPONENT / CARD: ON-SITE MATERIALS REQUEST CONTROL CONSOLE
  - UI Display: Urgent store material indents, safety equipment requests, and rebar delivery call-offs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ON-SITE MATERIALS REQUEST Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI PROGRESS & DELAY ANALYZER (Route: /site-management)
* COMPONENT / CARD: AI PROGRESS & DELAY ANALYZER CONTROL CONSOLE
  - UI Display: AI analysis of daily shift logs to detect bottlenecks and predict pour completion delays.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI PROGRESS & DELAY ANALYZER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI SITE OPERATIONS (Route: /site-management)
* COMPONENT / CARD: AI SITE OPERATIONS CONTROL CONSOLE
  - UI Display: Computer vision photo telemetry upload and automated PPE hazard warnings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI SITE OPERATIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /site-management)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Supervisor profile, mobile notification preferences, and default work zone tagging.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SiteManagementSiteSupervisorController` serves `GET/POST /site-management` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: SENIOR SITE ENGINEER
================================================================================

SUBDOMAIN (SIDEBAR): QUALITY CONTROL (Route: /senior-site-engineer)
* COMPONENT / CARD: QUALITY CONTROL CONTROL CONSOLE
  - UI Display: Pour Card issuance and authorization (slump tests, cover blocks, shuttering plumb sign-offs).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: QUALITY CONTROL Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CUBE TESTING LOGS (Route: /senior-site-engineer)
* COMPONENT / CARD: CUBE TESTING LOGS CONTROL CONSOLE
  - UI Display: Concrete Compressive Strength Registry (7-day and 28-day break tests, M35 grade pass certificates).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CUBE TESTING LOGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Pass certification archives compliance proof for RERA statutory handovers and unblocks the next structural level formwork erection.

SUBDOMAIN (SIDEBAR): BLUEPRINT CATALOG (Route: /senior-site-engineer)
* COMPONENT / CARD: BLUEPRINT CATALOG CONTROL CONSOLE
  - UI Display: Good For Construction (GFC) 2D/3D CAD Drawing Vault with revision control.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BLUEPRINT CATALOG Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): NCR RECORDS (Route: /senior-site-engineer)
* COMPONENT / CARD: NCR RECORDS CONTROL CONSOLE
  - UI Display: Non-Conformity Reports (NCR) registry, site deviation logs, and structural rectification plans.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: NCR RECORDS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI QUALITY ENGINEER (Route: /senior-site-engineer)
* COMPONENT / CARD: AI QUALITY ENGINEER CONTROL CONSOLE
  - UI Display: AI defect detection on uploaded pour photos and concrete strength gain curves.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI QUALITY ENGINEER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /senior-site-engineer)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Engineer signature certificates, CAD viewer preferences, and inspection checklist standards.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SeniorSiteEngineerController` serves `GET/POST /senior-site-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: QA/QC ENGINEER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (Route: /qa-qc-engineer)
* COMPONENT / CARD: OVERVIEW CONTROL CONSOLE
  - UI Display: Quality assurance compliance scorecard, audit pass rates, and active testing queues.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): INSPECTIONS (Route: /qa-qc-engineer)
* COMPONENT / CARD: INSPECTIONS CONTROL CONSOLE
  - UI Display: IS 456 standardized quality inspection checklists (structural steel, concrete, waterproofing, brickwork).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INSPECTIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LAB TESTING (Route: /qa-qc-engineer)
* COMPONENT / CARD: LAB TESTING CONTROL CONSOLE
  - UI Display: Laboratory compression testing machine log, rebar tensile testing, aggregate sieve analysis.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LAB TESTING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): NCR CENTER (Route: /qa-qc-engineer)
* COMPONENT / CARD: NCR CENTER CONTROL CONSOLE
  - UI Display: Formal Non-Conformity Report (NCR) issuance, severity classification, and corrective action verification.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: NCR CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SAFETY AUDITS (Route: /qa-qc-engineer)
* COMPONENT / CARD: SAFETY AUDITS CONTROL CONSOLE
  - UI Display: Environmental Health & Safety (EHS) audits, fire extinguisher checks, and scaffolding tags.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SAFETY AUDITS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI ASSISTANT (Route: /qa-qc-engineer)
* COMPONENT / CARD: AI ASSISTANT CONTROL CONSOLE
  - UI Display: AI crack width estimation, automated cube test compliance verifier, and standard code reference.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /qa-qc-engineer)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Testing standard parameters (IS 456, IS 516, IS 1786), calibration certificates, and inspection templates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QaQcEngineerController` serves `GET/POST /qa-qc-engineer` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: QUANTITY SURVEYOR (QS)
================================================================================

SUBDOMAIN (SIDEBAR): COST CONTROL CENTER (Route: /quantity-surveyor)
* COMPONENT / CARD: COST CONTROL CENTER CONTROL CONSOLE
  - UI Display: Itemized BOQ Master, Earthwork excavation spot levels, rate analysis, and Subcontractor MB Certification.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COST CONTROL CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `QuantitySurveyorQsController` serves `GET/POST /quantity-surveyor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI COST ASSISTANT (Route: /quantity-surveyor)
* COMPONENT / CARD: AI COST ASSISTANT CONTROL CONSOLE
  - UI Display: Automated Excel BOQ import parser, quantity take-off extraction from CAD, and variation estimator.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI COST ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `QuantitySurveyorQsController` serves `GET/POST /quantity-surveyor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /quantity-surveyor)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Standard Schedule of Rates (CPWD / State PWD), default deduction rules, and retention percentages.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `QuantitySurveyorQsController` serves `GET/POST /quantity-surveyor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: PROCUREMENT MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): INVENTORY OVERVIEW (Route: /procurement-manager)
* COMPONENT / CARD: INVENTORY OVERVIEW CONTROL CONSOLE
  - UI Display: Rolling materials buffer status (Cement, TMT Steel, Aggregates, Sand) and safety stock levels.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INVENTORY OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): STOCK LEDGER (Route: /procurement-manager)
* COMPONENT / CARD: STOCK LEDGER CONTROL CONSOLE
  - UI Display: Item-wise perpetual stock ledger, stock valuation (FIFO/Weighted Average), and consumption trends.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: STOCK LEDGER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PURCHASE REQUISITIONS (Route: /procurement-manager)
* COMPONENT / CARD: PURCHASE REQUISITIONS CONTROL CONSOLE
  - UI Display: Site material requisition queue (e.g., 42 MT Fe550D TMT Steel), PM authorization status.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PURCHASE REQUISITIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RFQ CONTROL CENTER (Route: /procurement-manager)
* COMPONENT / CARD: RFQ CONTROL CENTER CONTROL CONSOLE
  - UI Display: Request for Quotation (RFQ) creation, multi-vendor bid comparison matrix, and L1 bidder selection.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RFQ CONTROL CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PURCHASE ORDERS (Route: /procurement-manager)
* COMPONENT / CARD: PURCHASE ORDERS CONTROL CONSOLE
  - UI Display: PO Engine, commercial terms drafting, digital signing, GST tax calculations, and vendor dispatch.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PURCHASE ORDERS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): VENDOR MANAGEMENT (Route: /procurement-manager)
* COMPONENT / CARD: VENDOR MANAGEMENT CONTROL CONSOLE
  - UI Display: Vendor performance rating scorecards (on-time delivery, material test pass rate, pricing).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: VENDOR MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Supplier receives digital RFQ notification, reviews bill of quantities specifications, and submits sealed commercial pricing bid.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI PROCUREMENT ASSISTANT (Route: /procurement-manager)
* COMPONENT / CARD: AI PROCUREMENT ASSISTANT CONTROL CONSOLE
  - UI Display: Commodity price trend forecasts (Steel & Cement market index) and optimal purchase timing recommendations.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI PROCUREMENT ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /procurement-manager)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Approval limit thresholds, preferred vendor categories, and standard payment terms.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `ProcurementManagerController` serves `GET/POST /procurement-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: STORE MANAGER & WEIGHBRIDGE
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (Route: /store-manager)
* COMPONENT / CARD: OVERVIEW CONTROL CONSOLE
  - UI Display: Physical warehouse stock summary, active store bins, daily inward receipts, and yard storage capacity.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): GOODS RECEIPT (GRN) (Route: /store-manager)
* COMPONENT / CARD: GOODS RECEIPT (GRN) CONTROL CONSOLE
  - UI Display: Weighbridge integrated Goods Receipt Note (GRN), gross/tare weight capture, and Mill Test Certificate (MTC) upload.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: GOODS RECEIPT (GRN) Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Truck arrival at site weighbridge security gate; store keeper takes gross/tare weight readings and verifies vendor Mill Test Certificate (MTC).
    2. Database Tables & Specific MySQL Columns: MySQL `goods_receipt_notes` (`id`, `po_id`, `vehicle_number`, `gross_weight`, `tare_weight`, `net_weight`, `mtc_doc_url`, `status`).
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): INVENTORY BINS (Route: /store-manager)
* COMPONENT / CARD: INVENTORY BINS CONTROL CONSOLE
  - UI Display: Warehouse bay and yard rack bin cards (Rebar yard racks, cement silos, consumable stores).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INVENTORY BINS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): INTER-SITE (STN) (Route: /store-manager)
* COMPONENT / CARD: INTER-SITE (STN) CONTROL CONSOLE
  - UI Display: Stock Transfer Notes (STN) for plant and materials moving between projects with gate passes.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INTER-SITE (STN) Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI ASSISTANT (Route: /store-manager)
* COMPONENT / CARD: AI ASSISTANT CONTROL CONSOLE
  - UI Display: AI barcode scanner, automated weighbridge slip OCR digitizer, and inventory reconciliation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /store-manager)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Weighbridge tare tolerance limits, bin location schemas, and security gate check rules.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `StoreManagerWeighbridgeController` serves `GET/POST /store-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: SUBCONTRACTOR
================================================================================

SUBDOMAIN (SIDEBAR): MY CONTRACTS (Route: /subcontractor)
* COMPONENT / CARD: MY CONTRACTS CONTROL CONSOLE
  - UI Display: Active work orders master (e.g., RCC Structural Works G+11 Floors, ₹4.80 Cr contract value).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MY CONTRACTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CREW ATTENDANCE (Route: /subcontractor)
* COMPONENT / CARD: CREW ATTENDANCE CONTROL CONSOLE
  - UI Display: Daily labor mobilization submissions (skilled bar benders, carpenters, concrete helpers headcount).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CREW ATTENDANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Daily worker gate turnstile check-in via facial recognition or optical fingerprint biometric edge scanners transmitting real-time clock-in telemetry.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MEASUREMENT BOOK (MB) SUBMISSIONS (Route: /subcontractor)
* COMPONENT / CARD: MEASUREMENT BOOK (MB) SUBMISSIONS CONTROL CONSOLE
  - UI Display: Digital Measurement Book (MB) entries for completed floor slabs, columns, and walls.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MEASUREMENT BOOK (MB) SUBMISSIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Subcontractor completes daily structural execution (shuttering, rebar tying, slab casting) and submits measurement sheet for QS certification.
    2. Database Tables & Specific MySQL Columns: MySQL `mb_entries` (`claimed_qty`, `certified_qty`, `status`), `subcontractor_claims` (`gross_amount`, `retention_deduction`, `tds_deduction`, `net_payable`).
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Pushes verified payment liabilities to Finance & Accounts and deducts statutory retention money into the 5% defect liability reserve.

SUBDOMAIN (SIDEBAR): PROGRESS CLAIMS (Route: /subcontractor)
* COMPONENT / CARD: PROGRESS CLAIMS CONTROL CONSOLE
  - UI Display: Running Account (RA) bill submissions with certified quantities, 5% retention deductions, and net payable claims.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROGRESS CLAIMS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Subcontractor completes daily structural execution (shuttering, rebar tying, slab casting) and submits measurement sheet for QS certification.
    2. Database Tables & Specific MySQL Columns: MySQL `mb_entries` (`claimed_qty`, `certified_qty`, `status`), `subcontractor_claims` (`gross_amount`, `retention_deduction`, `tds_deduction`, `net_payable`).
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Pushes verified payment liabilities to Finance & Accounts and deducts statutory retention money into the 5% defect liability reserve.

SUBDOMAIN (SIDEBAR): MATERIAL INDENTS (Route: /subcontractor)
* COMPONENT / CARD: MATERIAL INDENTS CONTROL CONSOLE
  - UI Display: Requisitions for client-supplied materials (free-issue cement, steel) per contract quota.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MATERIAL INDENTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI CONTRACT ASSISTANT (Route: /subcontractor)
* COMPONENT / CARD: AI CONTRACT ASSISTANT CONTROL CONSOLE
  - UI Display: AI assistance for calculating measurement book volumes and drafting variation claims.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI CONTRACT ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /subcontractor)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Company banking details (NEFT/RTGS), GSTIN registration, and representative contacts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SubcontractorController` serves `GET/POST /subcontractor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: FINANCE & ACCOUNTS
================================================================================

SUBDOMAIN (SIDEBAR): FINANCE LEDGER (Route: /finance-accounts)
* COMPONENT / CARD: FINANCE LEDGER CONTROL CONSOLE
  - UI Display: Consolidated corporate general ledger, chart of accounts, trial balance, and balance sheet.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FINANCE LEDGER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ACCOUNTS RECEIVABLES (Route: /finance-accounts)
* COMPONENT / CARD: ACCOUNTS RECEIVABLES CONTROL CONSOLE
  - UI Display: Client construction billing, milestone demand notes, payment receipt vouchers, and aging analysis.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ACCOUNTS RECEIVABLES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ACCOUNTS PAYABLES (Route: /finance-accounts)
* COMPONENT / CARD: ACCOUNTS PAYABLES CONTROL CONSOLE
  - UI Display: 3-Way Match Verification Engine (PO vs GRN vs Vendor Invoice) and payment voucher creation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ACCOUNTS PAYABLES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CASH FLOW FORECAST (Route: /finance-accounts)
* COMPONENT / CARD: CASH FLOW FORECAST CONTROL CONSOLE
  - UI Display: Projected operational inflows and vendor payment obligations over 30/60/90 days.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CASH FLOW FORECAST Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PAYOUT APPROVALS (Route: /finance-accounts)
* COMPONENT / CARD: PAYOUT APPROVALS CONTROL CONSOLE
  - UI Display: Subcontractor claim releases (Claim #SC-104), vendor batch payouts, and banking RTGS files.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PAYOUT APPROVALS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Operational threshold reached (e.g., PO > ₹5 Lakhs, Pour Card ready for concrete batching, or Subcontractor Progress Claim submitted for payment).
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Unlocks the transaction for accounts disbursal, sends automated push notification to site engineer, and logs CDC audit trail.

SUBDOMAIN (SIDEBAR): TAX & COMPLIANCE (Route: /finance-accounts)
* COMPONENT / CARD: TAX & COMPLIANCE CONTROL CONSOLE
  - UI Display: GST Input Tax Credit (ITC) reconciliation, TDS deductions u/s 194C/194J, and statutory returns.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TAX & COMPLIANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI EXPENSE AUDITS (Route: /finance-accounts)
* COMPONENT / CARD: AI EXPENSE AUDITS CONTROL CONSOLE
  - UI Display: AI anomaly detection flagging duplicate vendor invoices, unauthorized rate spikes, and tax mismatch.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI EXPENSE AUDITS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /finance-accounts)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Bank account configurations, tax deduction rate tables, fiscal year settings, and voucher numbering.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceAccountsController` serves `GET/POST /finance-accounts` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: FINANCE DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): FINANCIAL OVERVIEW (Route: /finance-director)
* COMPONENT / CARD: FINANCIAL OVERVIEW CONTROL CONSOLE
  - UI Display: Corporate financial cockpit, revenue MTD (₹24.5 Cr), gross profit (₹7.6 Cr), net profit (₹5.8 Cr), and cash position (₹12.1 Cr).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FINANCIAL OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CASH FLOW CENTER (Route: /finance-director/cash)
* COMPONENT / CARD: CASH FLOW CENTER CONTROL CONSOLE
  - UI Display: 90-day rolling cash runway, liquidity stress tests, and treasury management.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CASH FLOW CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/cash` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): REVENUE MANAGEMENT (Route: /finance-director/revenue)
* COMPONENT / CARD: REVENUE MANAGEMENT CONTROL CONSOLE
  - UI Display: Revenue recognition policies, unbilled WIP reconciliation, and milestone invoicing velocity.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: REVENUE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/revenue` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RECEIVABLES (Route: /finance-director/receivables)
* COMPONENT / CARD: RECEIVABLES CONTROL CONSOLE
  - UI Display: High-value developer receivables ledger, overdue collections, and credit limits.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RECEIVABLES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/receivables` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PAYABLES (Route: /finance-director/payables)
* COMPONENT / CARD: PAYABLES CONTROL CONSOLE
  - UI Display: Approved subcontractor and supplier payables queue, payment discounting, and working capital optimization.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PAYABLES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/payables` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): EXPENSES LEDGER (Route: /finance-director/expenses)
* COMPONENT / CARD: EXPENSES LEDGER CONTROL CONSOLE
  - UI Display: Comprehensive corporate overhead ledger, project-wise direct costs, and machinery depreciation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXPENSES LEDGER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/expenses` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROJECT COST CONTROL (Route: /finance-director/cost-control)
* COMPONENT / CARD: PROJECT COST CONTROL CONTROL CONSOLE
  - UI Display: Earned Value Analysis, Cost Performance Index (CPI), and cost center variance alerts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT COST CONTROL Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/cost-control` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): BUDGET MONITORING (Route: /finance-director/budget)
* COMPONENT / CARD: BUDGET MONITORING CONTROL CONSOLE
  - UI Display: Multi-project capital budget utilization, WBS cost center health, and contingency reserves.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: BUDGET MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/budget` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): TAX & COMPLIANCE (Route: /finance-director/tax)
* COMPONENT / CARD: TAX & COMPLIANCE CONTROL CONSOLE
  - UI Display: Advance tax forecasting, corporate income tax provision, and RERA 70:30 escrow compliance.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TAX & COMPLIANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/tax` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AUDIT & STATUTORY (Route: /finance-director/audit)
* COMPONENT / CARD: AUDIT & STATUTORY CONTROL CONSOLE
  - UI Display: Statutory audit trails, tamper-proof financial transaction logs, and external auditor portal.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AUDIT & STATUTORY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/audit` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): FIXED ASSETS INVENTORY (Route: /finance-director/fixed-assets)
* COMPONENT / CARD: FIXED ASSETS INVENTORY CONTROL CONSOLE
  - UI Display: Capital equipment depreciation schedule, plant and machinery asset book values.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FIXED ASSETS INVENTORY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/fixed-assets` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): INVESTMENT TRACKER (Route: /finance-director/investments)
* COMPONENT / CARD: INVESTMENT TRACKER CONTROL CONSOLE
  - UI Display: Joint venture equity accounting, land banking investments, and short-term treasury yields.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INVESTMENT TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/investments` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): FINANCIAL REPORTS (Route: /finance-director/reports)
* COMPONENT / CARD: FINANCIAL REPORTS CONTROL CONSOLE
  - UI Display: Board financial packages, audited P&L statements, and cash flow statements.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FINANCIAL REPORTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/reports` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): APPROVAL CENTER (Route: /finance-director/approvals)
* COMPONENT / CARD: APPROVAL CENTER CONTROL CONSOLE
  - UI Display: Executive authorization desk for payments exceeding operational manager thresholds.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: APPROVAL CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Operational threshold reached (e.g., PO > ₹5 Lakhs, Pour Card ready for concrete batching, or Subcontractor Progress Claim submitted for payment).
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/approvals` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Unlocks the transaction for accounts disbursal, sends automated push notification to site engineer, and logs CDC audit trail.

SUBDOMAIN (SIDEBAR): AI FINANCE ASSISTANT (Route: /finance-director/ai)
* COMPONENT / CARD: AI FINANCE ASSISTANT CONTROL CONSOLE
  - UI Display: AI macroeconomic interest rate analysis, working capital optimization, and predictive cash projections.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI FINANCE ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Automated 3-way matching of Vendor Tax Invoice against PO and Weighbridge GRN, or milestone client demand note raised upon slab completion.
    2. Database Tables & Specific MySQL Columns: MySQL `finance_vouchers` (`id`, `voucher_type`, `amount`, `cost_center_id`, `status`), `gl_entries` (`debit_amount`, `credit_amount`), `client_invoices`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROFILE SETTINGS (Route: /finance-director/settings)
* COMPONENT / CARD: PROFILE SETTINGS CONTROL CONSOLE
  - UI Display: Financial governance policies, banking authorization tokens, and executive alert limits.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROFILE SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `FinanceDirectorController` serves `GET/POST /finance-director/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: WORKFORCE MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): WORKFORCE OVERVIEW (Route: /workforce-manager)
* COMPONENT / CARD: WORKFORCE OVERVIEW CONTROL CONSOLE
  - UI Display: Total active site workers (418 personnel), trade distribution, and live gate turnout.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WORKFORCE OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `biometric_punches` (`worker_id`, `project_id`, `punch_time`, `punch_type`), `workers` (`name`, `trade`, `daily_wage`, `aadhaar_hash`).
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): WORKER DATABASE (Route: /workforce-manager)
* COMPONENT / CARD: WORKER DATABASE CONTROL CONSOLE
  - UI Display: Master labor database, Aadhaar KYC verification, skill trade tags, and daily wage rates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WORKER DATABASE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): HEADCOUNT AUDITS (Route: /workforce-manager)
* COMPONENT / CARD: HEADCOUNT AUDITS CONTROL CONSOLE
  - UI Display: On-site biometric facial recognition muster roll verification and physical headcounts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: HEADCOUNT AUDITS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PAYROLL INTEGRATION (Route: /workforce-manager)
* COMPONENT / CARD: PAYROLL INTEGRATION CONTROL CONSOLE
  - UI Display: Contractor labor wage bill processing based on verified biometric turnstile punch hours.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PAYROLL INTEGRATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI WORKFORCE PLANNER (Route: /workforce-manager)
* COMPONENT / CARD: AI WORKFORCE PLANNER CONTROL CONSOLE
  - UI Display: AI labor gang mobilization predictor matching upcoming slab pouring schedules to required mason/carpenter headcount.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI WORKFORCE PLANNER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Daily worker gate turnstile check-in via facial recognition or optical fingerprint biometric edge scanners transmitting real-time clock-in telemetry.
    2. Database Tables & Specific MySQL Columns: MySQL `biometric_punches` (`worker_id`, `project_id`, `punch_time`, `punch_type`), `workers` (`name`, `trade`, `daily_wage`, `aadhaar_hash`).
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /workforce-manager)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Turnstile biometric device integrations, shift timing rules, and overtime calculation policies.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `WorkforceManagerController` serves `GET/POST /workforce-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: HR MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY (Route: /hr-manager)
* COMPONENT / CARD: EXECUTIVE SUMMARY CONTROL CONSOLE
  - UI Display: Corporate HR summary, total staff strength (128 employees), open positions, and monthly retention.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE SUMMARY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): WORKFORCE OVERVIEW (Route: /hr-manager/workforce)
* COMPONENT / CARD: WORKFORCE OVERVIEW CONTROL CONSOLE
  - UI Display: Engineering, administrative, and site management staff allocation across projects.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WORKFORCE OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `biometric_punches` (`worker_id`, `project_id`, `punch_time`, `punch_type`), `workers` (`name`, `trade`, `daily_wage`, `aadhaar_hash`).
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/workforce` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RECRUITMENT CENTER (Route: /hr-manager/recruitment)
* COMPONENT / CARD: RECRUITMENT CENTER CONTROL CONSOLE
  - UI Display: Job requisitions for senior engineers, project managers, safety officers, and candidate interview pipeline.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RECRUITMENT CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/recruitment` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): EMPLOYEE MANAGEMENT (Route: /hr-manager/employees)
* COMPONENT / CARD: EMPLOYEE MANAGEMENT CONTROL CONSOLE
  - UI Display: Staff profile master, employment contracts, role-based designation mapping, and emergency contacts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EMPLOYEE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/employees` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ATTENDANCE MANAGEMENT (Route: /hr-manager/attendance)
* COMPONENT / CARD: ATTENDANCE MANAGEMENT CONTROL CONSOLE
  - UI Display: Staff biometric and mobile app attendance logs, shift rosters, and regularization requests.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ATTENDANCE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Daily worker gate turnstile check-in via facial recognition or optical fingerprint biometric edge scanners transmitting real-time clock-in telemetry.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/attendance` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PAYROLL CENTER (Route: /hr-manager/payroll)
* COMPONENT / CARD: PAYROLL CENTER CONTROL CONSOLE
  - UI Display: Monthly employee salary muster, PF/ESI statutory contributions, professional tax, and pay slip dispatch.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PAYROLL CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/payroll` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEAVE MANAGEMENT (Route: /hr-manager/leave)
* COMPONENT / CARD: LEAVE MANAGEMENT CONTROL CONSOLE
  - UI Display: Leave application approvals, annual leave balances, and project delegate assignments.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAVE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/leave` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PERFORMANCE MANAGEMENT (Route: /hr-manager/performance)
* COMPONENT / CARD: PERFORMANCE MANAGEMENT CONTROL CONSOLE
  - UI Display: Annual employee appraisals, KPI scorecards, milestone achievement bonuses, and promotion reviews.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PERFORMANCE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/performance` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): TRAINING CENTER (Route: /hr-manager/training)
* COMPONENT / CARD: TRAINING CENTER CONTROL CONSOLE
  - UI Display: Site safety induction programs, BIM software training, and construction quality certification workshops.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TRAINING CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/training` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): COMPLIANCE CENTER (Route: /hr-manager/compliance)
* COMPONENT / CARD: COMPLIANCE CENTER CONTROL CONSOLE
  - UI Display: Labor law compliance, Contract Labor Regulation & Abolition (CLRA) licenses, and factory inspectorate filings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMPLIANCE CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/compliance` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): EMPLOYEE ENGAGEMENT (Route: /hr-manager/engagement)
* COMPONENT / CARD: EMPLOYEE ENGAGEMENT CONTROL CONSOLE
  - UI Display: Staff satisfaction surveys, welfare initiatives, safety recognition awards, and grievance redressal.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EMPLOYEE ENGAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/engagement` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI HR ASSISTANT (Route: /hr-manager/ai)
* COMPONENT / CARD: AI HR ASSISTANT CONTROL CONSOLE
  - UI Display: AI candidate resume screening, automated policy Q&A assistant, and attrition risk predictor.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI HR ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /hr-manager/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Company leave policies, holiday calendars, grade pay bands, and appraisal cycles.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `HrManagerController` serves `GET/POST /hr-manager/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: SALES EXECUTIVE
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD OVERVIEW (Route: /sales-executive)
* COMPONENT / CARD: DASHBOARD OVERVIEW CONTROL CONSOLE
  - UI Display: Sales performance dashboard, quarterly unit booking targets, active prospects, and realized revenue.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DASHBOARD OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MY LEADS (Route: /sales-executive)
* COMPONENT / CARD: MY LEADS CONTROL CONSOLE
  - UI Display: Inbound lead pool, customer contact cards, budget qualifications, and preferred unit typologies.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MY LEADS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): LEAD QUALIFICATION (Route: /sales-executive)
* COMPONENT / CARD: LEAD QUALIFICATION CONTROL CONSOLE
  - UI Display: Lead scoring matrix, purchasing timeframe, loan eligibility, and customer requirement analysis.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAD QUALIFICATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): FOLLOW-UP CENTER (Route: /sales-executive)
* COMPONENT / CARD: FOLLOW-UP CENTER CONTROL CONSOLE
  - UI Display: Daily client call schedule, WhatsApp follow-ups, and site visit appointments.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FOLLOW-UP CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROPOSAL TRACKER (Route: /sales-executive)
* COMPONENT / CARD: PROPOSAL TRACKER CONTROL CONSOLE
  - UI Display: Commercial proposal builder, RERA-compliant price quotes, and payment schedule options.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROPOSAL TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): CLIENT COMMUNICATION (Route: /sales-executive)
* COMPONENT / CARD: CLIENT COMMUNICATION CONTROL CONSOLE
  - UI Display: Integrated email and SMS client messaging history and call recording logs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CLIENT COMMUNICATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Property buyer logs into customer portal to view real-time construction stage photos, download RERA receipts, or schedule snagging walkthroughs.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SALES PIPELINE (Route: /sales-executive)
* COMPONENT / CARD: SALES PIPELINE CONTROL CONSOLE
  - UI Display: Interactive CRM Kanban pipeline (New -> Contacted -> Site Visit -> Proposal -> Booking Closed).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SALES PIPELINE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): REVENUE TRACKER (Route: /sales-executive)
* COMPONENT / CARD: REVENUE TRACKER CONTROL CONSOLE
  - UI Display: Personal sales revenue realization, booking advance collections, and incentive calculations.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: REVENUE TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CONVERSION TRACKER (Route: /sales-executive)
* COMPONENT / CARD: CONVERSION TRACKER CONTROL CONSOLE
  - UI Display: Lead-to-visit and visit-to-booking conversion percentage analytics.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CONVERSION TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DAILY ACTIVITY (Route: /sales-executive)
* COMPONENT / CARD: DAILY ACTIVITY CONTROL CONSOLE
  - UI Display: Daily activity log, outbound calls completed, customer meetings, and model flat walkthroughs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DAILY ACTIVITY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI SALES ASSISTANT (Route: /sales-executive)
* COMPONENT / CARD: AI SALES ASSISTANT CONTROL CONSOLE
  - UI Display: AI pitch generation, customer objection handling responses, and personalized property match recommendations.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI SALES ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /sales-executive)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Executive sales target preferences, email signatures, and calendar integration.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CALENDAR VIEW (Route: /sales-executive)
* COMPONENT / CARD: CALENDAR VIEW CONTROL CONSOLE
  - UI Display: Visual calendar of upcoming customer appointments, site inspections, and property token signing meetings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CALENDAR VIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SalesExecutiveController` serves `GET/POST /sales-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: MARKETING MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY (Route: /marketing-manager)
* COMPONENT / CARD: EXECUTIVE SUMMARY CONTROL CONSOLE
  - UI Display: Marketing dashboard, total ad spend, blended customer acquisition cost (CAC), and pipeline value generated.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE SUMMARY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEAD GEN CENTER (Route: /marketing-manager/lead-gen)
* COMPONENT / CARD: LEAD GEN CENTER CONTROL CONSOLE
  - UI Display: Inbound lead webhook listeners (99acres, MagicBricks, Housing.com, social media lead forms).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAD GEN CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/lead-gen` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): CAMPAIGN PERFORMANCE (Route: /marketing-manager/campaigns)
* COMPONENT / CARD: CAMPAIGN PERFORMANCE CONTROL CONSOLE
  - UI Display: Multi-channel advertising campaigns, budget allocation, cost per lead (CPL), and return on ad spend (ROAS).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CAMPAIGN PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/campaigns` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DIGITAL MARKETING (Route: /marketing-manager/digital-marketing)
* COMPONENT / CARD: DIGITAL MARKETING CONTROL CONSOLE
  - UI Display: Online marketing performance, display banners, programmatic ads, and channel attribution.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DIGITAL MARKETING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/digital-marketing` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SEO ANALYTICS (Route: /marketing-manager/seo)
* COMPONENT / CARD: SEO ANALYTICS CONTROL CONSOLE
  - UI Display: Organic website traffic, keyword rankings ('Luxury 3BHK flats Chennai'), and landing page speed.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SEO ANALYTICS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/seo` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SOCIAL MEDIA CENTER (Route: /marketing-manager/social-media)
* COMPONENT / CARD: SOCIAL MEDIA CENTER CONTROL CONSOLE
  - UI Display: Social channel metrics, engagement analytics (LinkedIn, Instagram, YouTube), and video walkthrough reach.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SOCIAL MEDIA CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/social-media` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): WEBSITE ANALYTICS (Route: /marketing-manager/website)
* COMPONENT / CARD: WEBSITE ANALYTICS CONTROL CONSOLE
  - UI Display: Landing page visitor traffic, bounce rates, conversion funnels, and UTM tracking.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WEBSITE ANALYTICS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/website` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): GOOGLE ADS (Route: /marketing-manager/google-ads)
* COMPONENT / CARD: GOOGLE ADS CONTROL CONSOLE
  - UI Display: PPC search campaigns, keyword bid management, quality scores, and click-through rates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: GOOGLE ADS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/google-ads` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): META ADS (Route: /marketing-manager/meta-ads)
* COMPONENT / CARD: META ADS CONTROL CONSOLE
  - UI Display: Facebook & Instagram targeted advertising, custom audience lookalikes, and video ad performance.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: META ADS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/meta-ads` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CONTENT MANAGEMENT (Route: /marketing-manager/content)
* COMPONENT / CARD: CONTENT MANAGEMENT CONTROL CONSOLE
  - UI Display: Project brochures, high-res 3D architectural renders, drone aerial footage, and press releases.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CONTENT MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/content` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MARKETING ROI (Route: /marketing-manager/roi)
* COMPONENT / CARD: MARKETING ROI CONTROL CONSOLE
  - UI Display: Channel-wise marketing ROI comparison, customer lifetime value, and cost-per-booking metrics.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MARKETING ROI Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/roi` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): COMPETITOR ANALYSIS (Route: /marketing-manager/competitor)
* COMPONENT / CARD: COMPETITOR ANALYSIS CONTROL CONSOLE
  - UI Display: Regional real estate advertising monitoring, competitor pricing, and market share benchmarks.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMPETITOR ANALYSIS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/competitor` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI MARKETING ASSISTANT (Route: /marketing-manager/ai)
* COMPONENT / CARD: AI MARKETING ASSISTANT CONTROL CONSOLE
  - UI Display: AI ad copywriting generator, automated creative A/B testing suggestions, and audience segmentation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI MARKETING ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /marketing-manager/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Ad network API credentials, tracking pixel configurations, and marketing budget limits.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `MarketingManagerController` serves `GET/POST /marketing-manager/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: DIGITAL MARKETING TEAM LEAD (TL)
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY (Route: /digital-marketing-tl)
* COMPONENT / CARD: EXECUTIVE SUMMARY CONTROL CONSOLE
  - UI Display: Digital marketing summary, qualified leads generated, budget spend rate, and channel efficiency.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: EXECUTIVE SUMMARY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEAD GENERATION CENTER (Route: /digital-marketing-tl)
* COMPONENT / CARD: LEAD GENERATION CENTER CONTROL CONSOLE
  - UI Display: Real-time inbound lead distribution queue and sales executive assignment SLA.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAD GENERATION CENTER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): CAMPAIGN MANAGEMENT (Route: /digital-marketing-tl)
* COMPONENT / CARD: CAMPAIGN MANAGEMENT CONTROL CONSOLE
  - UI Display: Multi-platform campaign setup, budget reallocation, and UTM tagging standards.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CAMPAIGN MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AD PERFORMANCE (Route: /digital-marketing-tl)
* COMPONENT / CARD: AD PERFORMANCE CONTROL CONSOLE
  - UI Display: PPC and social media ad performance, CPC, CTR, and lead conversion rates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AD PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SEO PERFORMANCE (Route: /digital-marketing-tl)
* COMPONENT / CARD: SEO PERFORMANCE CONTROL CONSOLE
  - UI Display: Search engine optimization audit, organic keyword growth, and backlink monitoring.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SEO PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SOCIAL MEDIA OVERVIEW (Route: /digital-marketing-tl)
* COMPONENT / CARD: SOCIAL MEDIA OVERVIEW CONTROL CONSOLE
  - UI Display: Social media brand footprint, follower engagement, and video campaign metrics.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SOCIAL MEDIA OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CONTENT CALENDAR (Route: /digital-marketing-tl)
* COMPONENT / CARD: CONTENT CALENDAR CONTROL CONSOLE
  - UI Display: Content release schedule for project progress videos, festival offers, and construction updates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CONTENT CALENDAR Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): TEAM PERFORMANCE (Route: /digital-marketing-tl)
* COMPONENT / CARD: TEAM PERFORMANCE CONTROL CONSOLE
  - UI Display: Digital marketing team task completion, ad creation turnaround, and quality score targets.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: TEAM PERFORMANCE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): MARKETING BUDGET (Route: /digital-marketing-tl)
* COMPONENT / CARD: MARKETING BUDGET CONTROL CONSOLE
  - UI Display: Monthly marketing budget burn tracking across Google, Meta, Print, and Event channels.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MARKETING BUDGET Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Quantity Surveyor prepares itemized BOQ limits; Director allocates WBS budgets; Site execution expenses and purchase orders log real-time spend.
    2. Database Tables & Specific MySQL Columns: MySQL `project_budgets` (`id`, `project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount`), `boq_items` (`tender_qty`, `unit_rate`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): LEAD QUALITY ANALYSIS (Route: /digital-marketing-tl)
* COMPONENT / CARD: LEAD QUALITY ANALYSIS CONTROL CONSOLE
  - UI Display: Sales feedback loop on lead qualification rates and junk lead filtering.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAD QUALITY ANALYSIS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site supervisor completes physical pour; QA/QC team casts specimen concrete cubes and logs 7-day and 28-day compression testing machine breaks.
    2. Database Tables & Specific MySQL Columns: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days`, `breaking_load_kn`, `compressive_strength_mpa`, `passed`), `ncr_records` (`severity`, `status`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): COMPETITOR MONITORING (Route: /digital-marketing-tl)
* COMPONENT / CARD: COMPETITOR MONITORING CONTROL CONSOLE
  - UI Display: Competitor digital ad intelligence and keyword gap analysis.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: COMPETITOR MONITORING Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI MARKETING ASSISTANT (Route: /digital-marketing-tl)
* COMPONENT / CARD: AI MARKETING ASSISTANT CONTROL CONSOLE
  - UI Display: AI campaign optimization recommendations, ad fatigue alerts, and bid adjustment suggestions.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI MARKETING ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `marketing_campaigns` (`campaign_name`, `channel`, `monthly_budget`, `cpl`), `campaign_metrics` (`clicks`, `conversions`, `roas`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /digital-marketing-tl)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Lead routing rules, webhook endpoints, and team assignment configurations.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingTeamLeadTlController` serves `GET/POST /digital-marketing-tl` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: DIGITAL MARKETING EXECUTIVE
================================================================================

SUBDOMAIN (SIDEBAR): MY TASKS (Route: /digital-marketing-executive)
* COMPONENT / CARD: MY TASKS CONTROL CONSOLE
  - UI Display: Daily task checklist: ad copy updates, social post scheduling, and SEO meta tags optimization.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: MY TASKS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Triggered automatically upon milestone completion or dispatched ad-hoc by Project Manager to site engineers, QS, procurement, and finance officers.
    2. Database Tables & Specific MySQL Columns: MySQL `pm_command_tasks` (`id`, `project_id`, `title`, `assigned_to_role`, `assigned_user_id`, `status`, `completed_at`, `organization_id`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): LEAD SOURCES (Route: /digital-marketing-executive)
* COMPONENT / CARD: LEAD SOURCES CONTROL CONSOLE
  - UI Display: Lead channel tracking, source attribution analysis, and portal lead validation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: LEAD SOURCES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Digital marketing webhook captures inbound inquiry from property portals (99acres, MagicBricks) or prospective buyer completes on-site walk-in registration.
    2. Database Tables & Specific MySQL Columns: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `budget_range`, `stage`), `proposals` (`quoted_amount`), `sales_bookings` (`token_amount`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Blocks unit inventory on interactive floor plans and updates sales revenue forecasts in the Managing Director executive cockpit.

SUBDOMAIN (SIDEBAR): SEO TASKS (Route: /digital-marketing-executive)
* COMPONENT / CARD: SEO TASKS CONTROL CONSOLE
  - UI Display: On-page SEO optimization, technical SEO fixes, image alt-tag updates, and internal linking.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SEO TASKS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Triggered automatically upon milestone completion or dispatched ad-hoc by Project Manager to site engineers, QS, procurement, and finance officers.
    2. Database Tables & Specific MySQL Columns: MySQL `pm_command_tasks` (`id`, `project_id`, `title`, `assigned_to_role`, `assigned_user_id`, `status`, `completed_at`, `organization_id`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Completing the task releases related requisitions or bills in adjacent department portals and recalculates overall project health scores.

SUBDOMAIN (SIDEBAR): GOOGLE ADS (Route: /digital-marketing-executive)
* COMPONENT / CARD: GOOGLE ADS CONTROL CONSOLE
  - UI Display: Google Search and Display campaign management, negative keyword lists, and daily bid monitoring.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: GOOGLE ADS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): META ADS (Route: /digital-marketing-executive)
* COMPONENT / CARD: META ADS CONTROL CONSOLE
  - UI Display: Facebook & Instagram carousel ad setup, lead form integration, and demographic targeting.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: META ADS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Marketing Director allocates monthly promotional budget across Google Ads, Meta Ads, and outdoor print media with dynamic UTM conversion tracking.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SOCIAL MEDIA (Route: /digital-marketing-executive)
* COMPONENT / CARD: SOCIAL MEDIA CONTROL CONSOLE
  - UI Display: Daily social posting across platforms, community response monitoring, and hashtag research.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SOCIAL MEDIA Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CONTENT CREATION (Route: /digital-marketing-executive)
* COMPONENT / CARD: CONTENT CREATION CONTROL CONSOLE
  - UI Display: Drafting marketing copy, blog posts, project construction stories, and email newsletters.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CONTENT CREATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): WEBSITE MANAGEMENT (Route: /digital-marketing-executive)
* COMPONENT / CARD: WEBSITE MANAGEMENT CONTROL CONSOLE
  - UI Display: Landing page CMS updates, project floor plan uploads, and price sheet updates.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: WEBSITE MANAGEMENT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): GOOGLE BUSINESS PROFILE (Route: /digital-marketing-executive)
* COMPONENT / CARD: GOOGLE BUSINESS PROFILE CONTROL CONSOLE
  - UI Display: Local SEO management, Google Maps job-site profile updates, and customer reviews response.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: GOOGLE BUSINESS PROFILE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PROJECT PORTFOLIO (Route: /digital-marketing-executive)
* COMPONENT / CARD: PROJECT PORTFOLIO CONTROL CONSOLE
  - UI Display: Digital project showcases, architectural render galleries, and virtual walkthrough video uploads.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PROJECT PORTFOLIO Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `projects` (`id`, `name`, `client_name`, `budget`, `target_budget`, `status`, `organization_id`), `project_budgets` (`allocated_amount`, `spent_amount`).
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Updates store stock balances, triggers QA coupon tensile tests, and queues verified 3-way match in Accounts Payables.

SUBDOMAIN (SIDEBAR): PERFORMANCE TRACKER (Route: /digital-marketing-executive)
* COMPONENT / CARD: PERFORMANCE TRACKER CONTROL CONSOLE
  - UI Display: Personal performance analytics, clicks generated, qualified leads delivered, and task completion.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PERFORMANCE TRACKER Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI CONTENT ASSISTANT (Route: /digital-marketing-executive)
* COMPONENT / CARD: AI CONTENT ASSISTANT CONTROL CONSOLE
  - UI Display: AI copy generator for social media posts, advertising headlines, and SEO blog articles.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI CONTENT ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /digital-marketing-executive)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Social platform account tokens, notification preferences, and default profile settings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `DigitalMarketingExecutiveController` serves `GET/POST /digital-marketing-executive` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: CUSTOMER / CLIENT / PROPERTY BUYER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (Route: /client-portal)
* COMPONENT / CARD: OVERVIEW CONTROL CONSOLE
  - UI Display: Buyer dashboard, purchased apartment unit summary (Unit B-801, 8th Floor), and overall project progress (62%).
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): CONSTRUCTION STAGES (Route: /client-portal)
* COMPONENT / CARD: CONSTRUCTION STAGES CONTROL CONSOLE
  - UI Display: Stage-by-stage construction milestones (Substructure, Framing, Brickwork, Finishes) with verified progress photos.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: CONSTRUCTION STAGES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): INVOICES & PAYMENTS (Route: /client-portal)
* COMPONENT / CARD: INVOICES & PAYMENTS CONTROL CONSOLE
  - UI Display: Construction-linked milestone payment demand notes, online payment gateway (Razorpay/UPI), and tax receipts.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: INVOICES & PAYMENTS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): 3D BLUEPRINTS & BIM (Route: /client-portal)
* COMPONENT / CARD: 3D BLUEPRINTS & BIM CONTROL CONSOLE
  - UI Display: Interactive 3D model allowing the buyer to rotate and walk through their purchased apartment layout.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: 3D BLUEPRINTS & BIM Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SNAG & WARRANTY (DLP) (Route: /client-portal)
* COMPONENT / CARD: SNAG & WARRANTY (DLP) CONTROL CONSOLE
  - UI Display: Pre-handover snag reporting, photo ticket creation, and 5-Year Defect Liability Period (DLP) warranty claims.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SNAG & WARRANTY (DLP) Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI CONCIERGE (Route: /client-portal)
* COMPONENT / CARD: AI CONCIERGE CONTROL CONSOLE
  - UI Display: AI client virtual assistant answering construction milestone timeline queries, loan documentation, and amenities specs.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI CONCIERGE Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /client-portal)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Buyer contact details, co-owner registration, password management, and notification settings.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `CustomerClientPropertyBuyerController` serves `GET/POST /client-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: VENDOR / SUPPLIER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (Route: /vendor-portal)
* COMPONENT / CARD: OVERVIEW CONTROL CONSOLE
  - UI Display: Supplier dashboard, active Purchase Orders, dispatched consignments, and cleared payments YTD.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): RFQ QUOTATIONS (Route: /vendor-portal)
* COMPONENT / CARD: RFQ QUOTATIONS CONTROL CONSOLE
  - UI Display: Live RFQ bidding desk: view client material requests (e.g. 42 MT TMT Steel) and submit sealed commercial bids.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: RFQ QUOTATIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Site inventory reaches automated safety reorder threshold (ROP); Senior Site Engineer raises Material Requisition; authorized by Project Manager.
    2. Database Tables & Specific MySQL Columns: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `total_amount`, `gst_amount`, `status`), `inventory_balances` (`current_stock`, `reorder_threshold`).
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PURCHASE ORDERS (Route: /vendor-portal)
* COMPONENT / CARD: PURCHASE ORDERS CONTROL CONSOLE
  - UI Display: Confirmed Purchase Orders signed by BuildCon, PO acknowledgment, and delivery schedule confirmation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PURCHASE ORDERS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): DELIVERY CHALLANS & GATE ENTRY (Route: /vendor-portal)
* COMPONENT / CARD: DELIVERY CHALLANS & GATE ENTRY CONTROL CONSOLE
  - UI Display: Pre-dispatch gate pass creation, driver & truck registration, and Mill Test Certificate (MTC) upload.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: DELIVERY CHALLANS & GATE ENTRY Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): PAYMENTS & INVOICES (Route: /vendor-portal)
* COMPONENT / CARD: PAYMENTS & INVOICES CONTROL CONSOLE
  - UI Display: Tax invoice submission with IRN QR Code, 3-way match tracking, and payment clearance status.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: PAYMENTS & INVOICES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI ASSISTANT (Route: /vendor-portal)
* COMPONENT / CARD: AI ASSISTANT CONTROL CONSOLE
  - UI Display: AI assistant for invoice validation, delivery lead time estimation, and contract terms lookup.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI ASSISTANT Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /vendor-portal)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Vendor profile, bank account details for RTGS payouts, GSTIN certificate, and factory locations.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `VendorSupplierController` serves `GET/POST /vendor-portal` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.
================================================================================
DOMAIN: SUPER ADMIN
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (Route: /super-admin)
* COMPONENT / CARD: OVERVIEW CONTROL CONSOLE
  - UI Display: Multi-tenant system cluster telemetry, active tenant organizations, total users, database latency, and Redis cache hit rate.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: OVERVIEW Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Project initialization awarded via client tender; baseline contract value and site handover scheduled by Project Director via Project Initializer Form.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ORGANIZATIONS (Route: /super-admin/organizations)
* COMPONENT / CARD: ORGANIZATIONS CONTROL CONSOLE
  - UI Display: Tenant Onboarding & Provisioning Engine: create and manage enterprise construction tenant workspaces.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ORGANIZATIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/organizations` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SUBSCRIPTIONS (Route: /super-admin/subscriptions)
* COMPONENT / CARD: SUBSCRIPTIONS CONTROL CONSOLE
  - UI Display: SaaS subscription tiers, module access entitlements, tenant seat licenses, and billing cycles.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SUBSCRIPTIONS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/subscriptions` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): ERP MODULES (Route: /super-admin/modules)
* COMPONENT / CARD: ERP MODULES CONTROL CONSOLE
  - UI Display: Global modular switchboard: enable/disable system modules (BIM Viewer, AI Vision, 3-Way Matching, Payroll) across tenants.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: ERP MODULES Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/modules` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): AI CONFIGURATION (Route: /super-admin/ai)
* COMPONENT / CARD: AI CONFIGURATION CONTROL CONSOLE
  - UI Display: AI backend microservice model endpoints, OpenAI / Anthropic / Gemini API key rotation, and model hyperparameters.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: AI CONFIGURATION Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/ai` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SYSTEM HEALTH (Route: /super-admin/health)
* COMPONENT / CARD: SYSTEM HEALTH CONTROL CONSOLE
  - UI Display: Live Spring Boot Actuator health checks, MySQL connection pool status, Redis memory, and background task queues.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SYSTEM HEALTH Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/health` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): FORGOT PASSWORDS (Route: /super-admin/forgot-passwords)
* COMPONENT / CARD: FORGOT PASSWORDS CONTROL CONSOLE
  - UI Display: Global password reset requests and cryptographic session revocation.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: FORGOT PASSWORDS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/forgot-passwords` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.

SUBDOMAIN (SIDEBAR): SETTINGS (Route: /super-admin/settings)
* COMPONENT / CARD: SETTINGS CONTROL CONSOLE
  - UI Display: Global security policies, JWT token expiration parameters, CORS origins, and system audit logging rules.
  - User Action: Click to inspect detailed metrics, filter data, or execute role-specific workflow action.
  - Target Modal / Detailed View: SETTINGS Detailed Dossier:
    * Tab 1: Operational Overview & Core Financial Metrics (Target Budget, Actual Cumulative Spend, CV, SV, Handover Timelines, Assigned Leadership).
    * Tab 2: Engineering & Workforce Specs (Structural Framing System, GFC Plan No, Physical Dimensions, Gang Headcounts, Safety Passports).
    * Tab 3: AI Risk & Board Directives (AI Hazard Warnings, Computer Vision defect inference, Board remarks, active non-compliances).
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger & Role: Corporate administration event triggered by authorized enterprise user with role-based JWT bearer authentication.
    2. Database Tables & Specific MySQL Columns: MySQL `audit_logs` (`entity_name`, `entity_id`, `action`, `user_id`, `created_at`), `organizations`, `users`, `roles`.
    3. Processing & Delivery: Spring Boot `SuperAdminController` serves `GET/POST /super-admin/settings` secured via `@PreAuthorize("hasRole('ROLE_...")"); aggregates DTO and delivers to Next.js dashboard state.
    4. Downstream Impact / Reflecting Actions: Refreshes real-time charts across executive dashboards and records cryptographic tamper-proof entry in system audit ledger.