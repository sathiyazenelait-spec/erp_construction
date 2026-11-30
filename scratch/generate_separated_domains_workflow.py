# -*- coding: utf-8 -*-
"""
Script to generate the complete, production-grade BuildCon ERP Workflow Specification
where EVERY SINGLE ROLE has its own independent DOMAIN (strictly separated, never combined):
1. Chairman
2. Managing Director (MD)
3. Project Director
4. Business Director
5. Project Manager
6. Construction Manager
7. Site Management / Site Supervisor
8. Senior Site Engineer
9. QA/QC Engineer
10. Quantity Surveyor (QS)
11. Procurement Manager
12. Store Manager & Weighbridge
13. Subcontractor
14. Finance & Accounts
15. Finance Director
16. Workforce Manager
17. HR Manager
18. Sales Executive
19. Marketing Manager
20. Digital Marketing Team Lead (TL)
21. Digital Marketing Executive
22. Customer / Client / Property Buyer
23. Vendor / Supplier
24. Super Admin

For each role:
- Domain = <ROLE NAME>
- Subdomain = <REAL DASHBOARD SIDEBAR ITEM>
- UI Display / Cards
- User Action
- Target Modal (Inspect Dossier with 3 tabs: Project Overview, Engineering & Workforce Specs, AI Risk & Board Directives)
- HOW THE DATA COMES HERE (DATA PROVENANCE):
  1. Originating Role & Upstream Trigger
  2. Database Table & Specific MySQL Columns
  3. Processing & Delivery (Spring Boot Controller, API routes, SQL queries)
  4. Downstream Impact / Reflecting Actions in Other Roles
"""

import os
import shutil
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

WORKFLOW_SPECIFICATION_TEXT = """================================================================================
BUILDCON ERP ENTERPRISE SPECIFICATION & COMPLETE INDIVIDUAL ROLE WORKFLOW
Organization: BuildWell Constructions Ltd (orgId: 1)
System Architecture: Next.js 14 App Router + Spring Boot 3.2.0 + MySQL 8.0 Multi-Tenant + FastAPI AI
Official Git Repository: https://github.com/sathiyazenelait-spec/erp_construction.git
================================================================================

All 24 roles are listed strictly as independent DOMAINS. Under each role domain,
every SUBDOMAIN corresponds directly to the functional sidebar menu navigation item
of that role's portal in BuildCon ERP.

================================================================================
DOMAIN: CHAIRMAN
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY
* CARD 1: TOTAL PROJECTS CARD
  - UI Display: "Total Projects: 18" (Status Filter Badges: 12 Active | 4 Delayed | 2 Planning)
  - User Action: Click "Total Projects" / "View Details"
  - Target Modal: TOTAL_PROJECTS (Project-Wise Detailed Grid)
    - Location: Chennai OMR Express, Chennai Porur Lake, Siruseri IT Corridor, Mount Road Core.
    - Typology / Area: Metropolitan High-Rise vs District HQ Commercial Hub.
    - Architect Spec: Sridhar & Associates, Studio Morph Architects, L&T Architectural Cell.
    - Size & Floors: 35,000 sq.ft to 75,000 sq.ft built-up area; G+3 to G+11 floors.
    - Financials: Target Budget (₹ 95.0 Lakhs) vs Actual Expenses (₹ 74.0 Lakhs).
    - Schedule Progress: Physical Progress (78%) vs Planned Progress (80%).
  - Secondary Action: Click "Inspect Dossier" on any individual project card.
  - Target Modal: Complete Project Dossier (ProjectDetailModal.tsx):
    - Tab 1: Project Overview
      * Client Developer Name & Rating (e.g., Brigade Infrastructure, 4.8 / 5.0).
      * Financial Metrics: Target Budget, Actual Cumulative Spend, Cost Variance (CV).
      * Schedule Metrics: Actual Progress (65%) vs Planned Progress (70%), Schedule Variance (SV).
      * Milestone Timeline: Site Handover Date, Baseline Handover Date, Forecast Completion Date.
      * Assigned Project Leadership: Assigned Project Manager & Senior Site Engineer.
    - Tab 2: Engineering and Workforce Specs
      * Structural Framing System: RCC Framed Structure / Post-Tensioned Flat Slab / Structural Steel Truss.
      * Architectural Specification & Good For Construction (GFC) Design Plan Number.
      * Physical Dimensions: Total Built-up Area (sq.ft) and Number of Floor Slabs.
      * Workforce Deployment: Active Headcount & Gang Allocation (Bar Benders: 45, Carpenters: 60, Helpers: 110).
      * Safety Record: Zero Lost Time Injury (LTI) Days, ESI/PF Safety Passport Verification Ratio.
    - Tab 3: AI Risk & Board Directives
      * AI Computer Vision Hazard Warnings: Honeycombing in concrete, PPE missing, perimeter fall risk.
      * AI Suggested Budget Adjustments & Monte Carlo estimated finish hours.
      * Board Remarks: Direct executive notes and directives recorded to site ledger.
      * Active Issues List: Outstanding subcontractor non-compliances, material stockout warnings.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Target Budget (₹ 95.0 L / ₹ 12.50 Cr Total):
       - Originating Role: Awarded in Client Tender. Project Director initializes the project via Project Initializer Form (POST /api/director/projects/create) and sets WBS budget limits via Scope Allocator (POST /api/director/budget/allocate).
       - Database Table: MySQL `projects` table (columns: `budget`, `target_budget`) and `project_budgets`.
       - Processing & Delivery: ChairmanController.getDashboardStatsUnified(orgId) executes `projectRepository.findByOrganizationId(orgId)`, aggregates totalBudget across all projects, and passes individual targetBudget values to the Next.js frontend state.
    2. Actual Cost / Spend (₹ 74.0 L / ₹ 9.50 Cr Total):
       - Originating Role: Subcontractor progress claims (RA bills) certified by Quantity Surveyor (QS) and store inventory material GRN disbursements approved by Finance.
       - Database Table: MySQL `finance_vouchers` (`amount`, `voucher_type = 'DEBIT'`, `cost_center_id`, `status = 'POSTED'`).
       - Processing & Delivery: ChairmanController runs native query aggregating debit vouchers linked to projects. Returns actualExpenses.
    3. Project Schedule & Progress (%):
       - Originating Role: Site Supervisor logs daily shift achievements via Daily Site Report (DSR). PM verifies and signs off.
       - Database Table: MySQL `site_reports` (`physical_progress_pct`, `report_date`) and `milestones` (`completion_pct`).
       - Processing & Delivery: Sourced from latest verified DSR record and delivered as physicalProgress.
    4. Downstream Impact:
       - Directives logged by Chairman in Tab 3 are saved via POST /api/chairman/directives and immediately push push-notifications and flash banners to the assigned Project Manager and Project Director's Command Centers.

SUBDOMAIN (SIDEBAR): CAPEX APPROVAL ENGINE
* CARD 1: HIGH-VALUE ASSET & MACHINERY ACQUISITION
  - UI Display: Capital expenditure requests exceeding ₹ 5,00,000 threshold (e.g., Potain Tower Crane Lease ₹ 12.5L, Schwing Stetter Concrete Batching Silo ₹ 24.0L).
  - User Action: Click "Authorize Capex Disbursal" or "Reject / Request Re-quote".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Procurement Manager creates a Capital PO (PO Type: CAPEX) following a requisition from Construction Manager.
    2. Database Table: MySQL `purchase_orders` (`po_type = 'CAPEX'`, `total_amount`, `approval_status = 'PENDING_CHAIRMAN'`).
    3. Processing & Delivery: Spring Boot CapexApprovalController.getPendingApprovals(orgId) filters high-value POs. Upon Chairman approval, updates `purchase_orders.approval_status = 'APPROVED'` and writes to `audit_logs`.
    4. Downstream Impact: Unlocks the PO for dispatch to the Vendor Portal and notifies Finance Director for letter of credit (LC) issuance.

SUBDOMAIN (SIDEBAR): PREDICTIVE DELAY HOTSPOTS
* CARD 1: AI MONTE CARLO SCHEDULE RISK MATRIX
  - UI Display: Flagged sites with critical path delay probabilities (e.g., Siruseri Tower B: Structural Steel Framing behind schedule by 18 days).
  - User Action: Click "Trigger Strategic Acceleration" -> Dispatches automated mobilization order for 2nd shift workforce.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Automated calculation by AI Analytics Engine based on Daily Site Reports (DSR) submitted by Site Supervisors.
    2. Database Table: MySQL `site_reports` and `project_milestones` (`planned_finish_date`, `actual_finish_date`, `variance_days`).
    3. Processing & Delivery: FastAPI AI microservice (/api/ai/predict-delays) evaluates schedule performance index (SPI = EV / PV). When SPI < 0.85, the project is pushed into the Chairman's Hotspot list.
    4. Downstream Impact: Dispatches emergency directives to Project Director and Workforce Manager to deploy emergency labor gangs.

SUBDOMAIN (SIDEBAR): EXECUTIVE P&L & EBITDA MARGIN MONITOR
* CARD 1: PORTFOLIO GROSS MARGIN CONTRIBUTION
  - UI Display: Target Margin: 22.4% | Blended Operational EBITDA: 18.6% | Net Retained Earnings: ₹ 4.12 Cr.
  - User Action: Drill down into individual project cost centers.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Finance & Accounts team posts revenue recognition invoices and reconciles subcontractor debit notes.
    2. Database Table: MySQL `gl_entries` (`debit_amount`, `credit_amount`, `account_code`, `project_id`).
    3. Processing & Delivery: FinanceController.getEbitdaSummary(orgId) aggregates operating income minus cost of goods sold (COGS). Delivered via Next.js server-side props.

SUBDOMAIN (SIDEBAR): URGENT STRATEGIC INTERVENTIONS
* CARD 1: BOARD-LEVEL INTERVENTION LEDGER
  - UI Display: Critical cross-departmental escalations (e.g., Municipal clearance hold-up at Porur Site, Subcontractor default notice).
  - User Action: Click "Issue Board Directive" -> Enter formal instruction and sign off.
  - Data Provenance: Sourced from MySQL `board_directives` and `escalation_tickets`. Directly visible in PM and Director command headers.

SUBDOMAIN (SIDEBAR): CONSOLIDATED MILESTONE TRACKER
* CARD 1: MASTER REVENUE MILESTONE TIMELINE
  - UI Display: Interactive multi-project Gantt bar highlighting upcoming client handover milestones and billing trigger dates.
  - Data Provenance: Aggregated across all active projects from `project_milestones` where `is_billing_milestone = true`.

SUBDOMAIN (SIDEBAR): INVESTMENT & SAFETY CENTER
* CARD 1: CORPORATE SAFETY (EHS) & CAPITAL RESERVES
  - UI Display: Group Lost Time Injury (LTI) Frequency Rate: 0.00 | Safety Compliance Ratio: 99.4% | Bank Guarantees in custody: ₹ 18.5 Cr.
  - Data Provenance: Sourced from `ehs_safety_audits` and `bank_facilities`.


================================================================================
DOMAIN: MANAGING DIRECTOR (MD)
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE COMMAND COCKPIT
* CARD 1: CORPORATE VALUATION & CASH VELOCITY
  - UI Display: Total Active Contract Book: ₹ 340.5 Cr | Cash Burn Rate: ₹ 1.42 Cr / Week | Working Capital Buffer: 45 Days.
  - User Action: Click "Cash Velocity Simulation" to project cash reserves over 60/90/180 days under varying client payment delays.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Finance Director submits weekly cash position; Client Invoices show receivables aging.
    2. Database Table: MySQL `finance_vouchers`, `client_invoices`, and `bank_accounts`.
    3. Processing & Delivery: MDController.getExecutiveCashVelocity(orgId) executes cashflow projection heuristics.
    4. Downstream Impact: MD flags high-risk credit accounts, locking new material requisitions on defaulting client projects.

SUBDOMAIN (SIDEBAR): COMMERCIAL REVENUE ASSURANCE
* CARD 1: UNBILLED WORK-IN-PROGRESS (WIP) VS BILLED REVENUE
  - UI Display: Certified Progress: ₹ 48.2 Cr | Invoiced to Clients: ₹ 42.0 Cr | Unbilled WIP: ₹ 6.2 Cr.
  - User Action: Click "Accelerate RA Billing" -> Automatically instructs QS and PM to seal Measurement Books for billing.
  - Data Provenance: Calculated by comparing QS-certified MB amounts in `subcontractor_claims` against `client_invoices`.

SUBDOMAIN (SIDEBAR): JOINT VENTURE & STAKEHOLDER PORTAL
* CARD 1: JV EQUITY & LANDOWNER SHARE RATIO
  - UI Display: Landowner Revenue Share: 32% | Developer Equity: 68% | Escrow Account Surplus: ₹ 12.8 Cr.
  - Data Provenance: Stored in MySQL `jv_agreements` and `escrow_accounts`.


================================================================================
DOMAIN: PROJECT DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): PORTFOLIO OVERVIEW & MULTI-SITE REGISTER
* CARD 1: MULTI-PROJECT PERFORMANCE BENCHMARKS
  - UI Display: Comprehensive matrix of all active sites, comparing Schedule Performance Index (SPI), Cost Performance Index (CPI), and Safety Ratings.
  - User Action: Click any site row to open Director Project Control Center.
  - Data Provenance: Spring Boot DirectorController.getAllProjectsOverview(orgId) joining `projects`, `project_budgets`, and `site_reports`.

SUBDOMAIN (SIDEBAR): PROJECT INITIALIZER FORM (CREATE PROJECT)
* COMPONENT: ENTERPRISE PROJECT CREATION WORKFLOW
  - UI Form: Project Name, Client Developer Name, Site Location (Lat/Long), Built-up Area (sq.ft), Contract Budget (₹), Baseline Handover Date, Assigned Project Manager.
  - User Action: Complete form fields and click "Initialize Project & Issue WBS Limits".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Award of Contract / LOI from Client Developer.
    2. Endpoint: POST /api/director/projects/create.
    3. Database Table: Inserts record into MySQL `projects` (`id`, `name`, `client_name`, `budget`, `status = 'ACTIVE'`, `organization_id = 1`).
    4. Downstream Impact: Automatically provisions the project across all 24 role portals, initializes default WBS Cost Centers in `project_budgets`, and sends assignment alert to Project Manager.

SUBDOMAIN (SIDEBAR): BUDGET & SCOPE ALLOCATOR (WBS COST CENTERS)
* COMPONENT: WORK BREAKDOWN STRUCTURE (WBS) BUDGET ALLOCATION
  - UI Display: Civil RCC Substructure (₹ 18.0 Cr) | Superstructure Framing (₹ 24.5 Cr) | MEP Services (₹ 8.5 Cr) | Architectural Finishes (₹ 7.1 Cr).
  - User Action: Define cost center allocations and click "Freeze Initial WBS Baseline".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Endpoint: POST /api/director/budget/allocate.
    2. Database Table: MySQL `project_budgets` (`project_id`, `cost_center_name`, `allocated_amount`, `revised_amount`, `spent_amount = 0`).
    3. Downstream Impact: Establishes hard budgetary ceilings; any Purchase Requisition or Subcontractor Work Order exceeding these limits triggers an automatic block requiring Director budget revision.

SUBDOMAIN (SIDEBAR): BASELINE GANTT SCHEDULER (CPM TIMELINE)
* COMPONENT: CRITICAL PATH METHOD (CPM) GANTT ENGINE
  - UI Display: Master schedule Gantt chart showing Earliest Start, Latest Finish, Slack Time, and Critical Path activities.
  - User Action: Drag milestone dependencies and click "Publish Master Baseline Schedule".
  - Data Provenance: Sourced from and written to MySQL `project_milestones` and `schedule_tasks`.

SUBDOMAIN (SIDEBAR): TENDER INITIALIZER & BIDDING DESK
* CARD 1: CLIENT TENDER & RFP ESTIMATION DESK
  - UI Display: Active client bids, tender submission deadlines, Earnest Money Deposits (EMD), and estimated profit margins.
  - Data Provenance: Stored in MySQL `tender_submissions` linked to QS preliminary cost estimations.


================================================================================
DOMAIN: BUSINESS DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): STRATEGIC GROWTH & NEW CONTRACTS
* CARD 1: ANNUAL REVENUE TARGET & ORDER BOOK HEALTH
  - UI Display: Target Contract Wins: ₹ 500 Cr | Achieved YTD: ₹ 385 Cr | Win Rate: 28.5%.
  - User Action: Review incoming RFPs and authorize bidding bond guarantees.
  - Data Provenance: Sourced from `crm_opportunities` and `tender_submissions`.

SUBDOMAIN (SIDEBAR): CRM DEVELOPER RELATIONSHIP REGISTRY
* CARD 1: STRATEGIC CLIENT ACCOUNTS MASTER
  - UI Display: Developer relationship cards (Brigade, Prestige, Casagrand) with historical payment reliability scores and lifetime contract values.
  - Data Provenance: Managed in MySQL `developer_accounts` joined with `client_invoices`.


================================================================================
DOMAIN: PROJECT MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY DOSSIER
* CARD 1: PROJECT HEALTH SNAPSHOT
  - UI Display: Project Value: ₹ 58.1 Cr | Progress: 62% | Budget Used: 56% | Profit Margin: 18% | Pending Approvals: 0 | Delay Risk: Low.
  - User Action: Click "Detailed Project View" -> Opens modal with project location, architectural specs, floor plans, and WBS breakdown.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Assigned to project by Project Director. Progress updated daily by Site Supervisor via DSR; expenses posted by Finance.
    2. Database Table: MySQL `projects`, `site_reports`, and `finance_vouchers`.
    3. Processing & Delivery: ProjectManagerController.getProjectDossier(projectId) computes real-time health ratios.
    4. Downstream Impact: Feeds real-time progress to Chairman Executive Summary and Client Portal.

SUBDOMAIN (SIDEBAR): PROJECT COMMAND CENTER (INTERACTIVE TASK LEDGER)
* COMPONENT: INTERACTIVE COMMAND TASKS LEDGER
  - UI Display:
    * Task 1: "Verify earthwork measurements" -> Assigned: Meenakshi (QS) -> Status: Completed.
    * Task 2: "Approve steel purchase requisition (42 MT Fe550D TMT Rebar Authorized)" -> Assigned: Venkatesh (Procurement) -> Status: Completed.
    * Task 3: "Review QC concrete cube tests (M35 Grade 28-day break tests: 38.4 MPa - Passed)" -> Assigned: Karthick (Senior Eng) -> Status: Completed.
    * Task 4: "Process subcontractor billing claims (Claim #SC-104 Reconciled & Released)" -> Assigned: Ramesh (Finance) -> Status: Completed.
  - User Action: Click any task badge to cycle status (PENDING -> IN_PROGRESS -> COMPLETED) or click "Proceed All Tasks".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Generated upon project milestone triggers or manually issued via POST /api/pm/tasks/create.
    2. Database Table: MySQL `pm_command_tasks` (`id`, `project_id`, `title`, `assigned_to_role`, `assigned_user_id`, `status`, `completed_at`).
    3. Processing & Delivery: ProjectManagerController.updateTaskStatus(taskId, status) updates database and fires notification events to the assigned department.
    4. Downstream Impact:
       - Marking Task 2 Completed unfreezes the purchase requisition in Procurement Manager's workspace.
       - Marking Task 4 Completed moves subcontractor claim #SC-104 to Accounts Payables for disbursement.

SUBDOMAIN (SIDEBAR): BUDGET MONITORING (BURN MTD AREA CHART)
* COMPONENT: MONTHLY BUDGET BURN MTD (₹)
  - UI Display: Interactive Area Chart comparing Planned Budget Burn vs Actual Spend across Month 1, Month 2, Month 3, and Month 4.
  - Data Provenance: Aggregated dynamically by querying MySQL `finance_vouchers` grouped by month against baseline allocations in `project_budgets`.

SUBDOMAIN (SIDEBAR): SUBCONTRACTOR MANAGEMENT (RATINGS)
* COMPONENT: SUBCONTRACTOR PROGRESS RATING
  - UI Display:
    * Concrete Specialist: Completion 100% | Completed.
    * MEP Contractor (Voltech): Completion 92% | On Track.
    * Interior Finisher: Completion 88% | On Track.
  - Data Provenance: Sourced from `subcontractor_contracts` joined with `subcontractor_claims` and QA/QC quality pass ratios.

SUBDOMAIN (SIDEBAR): PROGRESS MONITORING & CLAIM BUILDER
* COMPONENT: CLIENT PROGRESS BILLING BUILDER
  - UI Display: Cumulative physical progress calculation tool generating formal monthly client Running Account (RA) bills.
  - User Action: Click "Generate Client RA Bill & Forward to Accounts".
  - Data Provenance: Collates verified Measurement Book quantities and writes to MySQL `client_invoices` (`status = 'PENDING_FINANCE_VERIFICATION'`).

SUBDOMAIN (SIDEBAR): APPROVAL CENTER
* CARD 1: PENDING OPERATIONAL SIGN-OFFS
  - UI Display: Pending Pour Cards from Senior Site Engineer, Material Requisitions > 50 MT, Subcontractor variation requests.
  - User Action: Click "Approve with Digital Signature".
  - Data Provenance: Queries `approval_requests` where `approver_role = 'ROLE_PROJECT_MANAGER'`.

SUBDOMAIN (SIDEBAR): DOCUMENT CONTROL (GFC VAULT)
* CARD 1: GOOD FOR CONSTRUCTION (GFC) DRAWING REGISTER
  - UI Display: Master drawing list with current revision numbers, release dates, and architect transmittal notes.
  - Data Provenance: Stored in `drawing_vault` (`drawing_number`, `revision_code`, `status = 'GFC'`).

SUBDOMAIN (SIDEBAR): BOQ TRACKING & CHANGE ORDERS
* CARD 1: BILL OF QUANTITIES DEVIATION MONITOR
  - UI Display: Tracking items where actual executed quantities exceed tender limits by > 5% (e.g., Extra deep foundation excavation).
  - Data Provenance: Real-time delta comparison between `boq_items.tender_qty` and `boq_items.executed_qty`.

SUBDOMAIN (SIDEBAR): RISK CENTER
* CARD 1: SITE RISK & DELAY LOG
  - UI Display: High-temperature concrete curing risks, cement transporter strike warnings, monsoon preparation checklists.
  - Data Provenance: Maintained in MySQL `project_risks`.

SUBDOMAIN (SIDEBAR): LEAVE REQUESTS
* CARD 1: SITE CREW LEAVE AUTHORIZATION
  - UI Display: Leave applications from Site Supervisors and Site Engineers with handover delegate assignments.
  - Data Provenance: Filtered from `leave_requests` for personnel assigned to the project.


================================================================================
DOMAIN: CONSTRUCTION MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): FIELD OPERATIONS DASHBOARD
* CARD 1: SITE EXECUTION OVERVIEW
  - UI Display: Active work zones, concrete pouring schedule for the week, daily labor turnout across all zones.
  - User Action: Reallocate construction plant (e.g., mobilize mobile boom placer from Zone A to Zone C).
  - Data Provenance: Aggregated from daily supervisor logs in `site_reports` and equipment allocations.

SUBDOMAIN (SIDEBAR): METHOD STATEMENT & EXECUTION COMPLIANCE
* CARD 1: APPROVED CONSTRUCTION PROCEDURES
  - UI Display: Method statements for high-risk operations (e.g., Post-Tensioned beam stressing, deep shoring sheet piling).
  - User Action: Verify site adherence and sign off execution clearance.
  - Data Provenance: Stored in MySQL `construction_method_statements`.

SUBDOMAIN (SIDEBAR): HEAVY PLANT & MACHINERY LOGISTICS
* CARD 1: CRITICAL EQUIPMENT DEPLOYMENT SCHEDULE
  - UI Display: Tower cranes, passenger hoists, transit mixers, concrete pumps status and maintenance logs.
  - Data Provenance: Managed in `equipment_master` and `equipment_schedules`.


================================================================================
DOMAIN: SITE MANAGEMENT / SITE SUPERVISOR
================================================================================

SUBDOMAIN (SIDEBAR): DAILY LOGS & DSR
* COMPONENT: DAILY SITE REPORT (DSR) SUBMISSION FORM
  - UI Display: Shift selection, work executed description (e.g., "Level 4 column reinforcement tying and beam shuttering completed"), concrete volume poured, weather conditions.
  - User Action: Fill daily execution parameters and click "Submit Daily Site Report".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: End of shift handover by Site Supervisor.
    2. Endpoint: POST /api/site/reports/submit.
    3. Database Table: MySQL `site_reports` (`id`, `project_id`, `supervisor_id`, `report_date`, `shift`, `work_executed`, `physical_progress_pct`, `weather_condition`, `status = 'SUBMITTED'`).
    4. Downstream Impact:
       - Automatically increments the project physical progress metric visible to PM and Chairman.
       - Dispatches inspection request to Senior Site Engineer and QA/QC Engineer for completed structural segments.

SUBDOMAIN (SIDEBAR): LIVE FIELD PHOTO TELEMETRY
* COMPONENT: FIELD PHOTO CAPTURE & GPS WATERMARKING
  - UI Display: Multi-file photo upload interface with automatic GPS location and timestamp stamping.
  - User Action: Upload site execution photos (rebar tying, slab casting, brickwork).
  - Data Provenance: Photos uploaded to object storage and records created in MySQL `site_photos` (`project_id`, `photo_url`, `gps_lat`, `gps_lng`, `taken_at`).

SUBDOMAIN (SIDEBAR): AI COMPUTER VISION SAFETY & QUALITY AUDITS
* COMPONENT: AUTOMATED COMPUTER VISION INFERENCE
  - UI Display:
    * Safety Hazard Detected: 2 workers without safety harnesses near building edge (Zone 3).
    * Quality Risk Detected: Honeycombing observed on Column C-14 bottom pour.
  - Data Provenance: Uploaded site photos processed by FastAPI AI engine (/api/ai/vision-audit) running YOLOv8 detection models. Results stored in `ai_vision_audits`.

SUBDOMAIN (SIDEBAR): PRODUCTIVITY INDEX
* CARD 1: CREW WORKFORCE EFFICIENCY MONITOR
  - UI Display: Masonry output: 1.15 m³ / mason-day (Standard: 1.0 m³) | Rebar output: 180 kg / fitter-day.
  - Data Provenance: Calculated by dividing DSR physical output quantities by daily biometric labor headcount.

SUBDOMAIN (SIDEBAR): HEAVY EQUIPMENT RUNNING LOGS
* CARD 1: RUNNING HOUR & DIESEL CONSUMPTION ENTRY
  - UI Display: Daily hour-meter entry form for excavators, diesel generators, and concrete pumps.
  - Data Provenance: Stored in MySQL `equipment_logs` (`equipment_id`, `operating_hours`, `diesel_consumed_liters`).

SUBDOMAIN (SIDEBAR): DAILY SITE DIARY
* CARD 1: INCIDENTS, VISITORS & WORK STOPPAGES
  - UI Display: Formal diary capturing non-working hours due to heavy rain, municipal inspections, and VIP client site walkthroughs.
  - Data Provenance: Maintained in MySQL `site_diaries`.


================================================================================
DOMAIN: SENIOR SITE ENGINEER
================================================================================

SUBDOMAIN (SIDEBAR): BLUEPRINT CATALOG & DRAWING VAULT
* CARD 1: 2D/3D CAD DRAWING REGISTER & GFC SPECIFICATIONS
  - UI Display: Searchable vault of architectural, structural, and MEP Good For Construction (GFC) drawings.
  - User Action: Click "View 2D Blueprint" / "Download High-Res PDF" to inspect structural reinforcement detailing.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Uploaded by Project Architect and certified by Project Director.
    2. Database Table: MySQL `drawing_vault` (`id`, `project_id`, `drawing_no`, `title`, `revision`, `file_url`, `is_current_gfc = 1`).
    3. Processing & Delivery: SeniorSiteEngineerController.getDrawings(projectId) filters current revisions to ensure outdated drawings are never used on site.

SUBDOMAIN (SIDEBAR): QUALITY CONTROL & POUR CARDS (SLUMP TESTS)
* COMPONENT: PRE-CONCRETE POUR CARD AUTHORIZATION
  - UI Display: Pour Card #PC-202: Level 4 Slab Pour (Grade: M35 RMC, Volume: 140 m³).
    * Reinforcement tied per drawing: Checked.
    * Cover blocks placed (25mm): Checked.
    * Shuttering plumb and water-tight: Checked.
    * Electrical conduits laid: Checked.
  - User Action: Sign digital pour card and release concrete dispatch instruction.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Endpoint: POST /api/engineer/pour-cards/sign.
    2. Database Table: MySQL `pour_cards` (`id`, `project_id`, `element_name`, `grade_concrete`, `concrete_qty_m3`, `engineer_id`, `status = 'APPROVED'`).
    3. Downstream Impact: Automatically alerts Store Manager and RMC Batching Plant to commence concrete batching and truck dispatch.

SUBDOMAIN (SIDEBAR): BIM COORDINATION & CLASH DETECTION
* COMPONENT: 3D BIM STRUCTURAL & MEP CLASH VIEWER
  - UI Display: WebGL 3D viewer rendering IFC structural and HVAC models. Flags spatial clashes between air conditioning ducts and reinforced concrete beams.
  - Data Provenance: Stored in MySQL `bim_models` and rendered using client-side Three.js / IFC.js engines.

SUBDOMAIN (SIDEBAR): CUBE TESTING LOGS
* CARD 1: CONCRETE COMPRESSIVE STRENGTH LOGS
  - UI Display: 7-day test: 26.2 MPa (Target: 23.0 MPa - Passed) | 28-day break test: 38.4 MPa (Target: 35.0 MPa - Passed).
  - User Action: Review lab break test certificates and certify structural compliance.
  - Data Provenance: Sourced from QA/QC compressive testing machine entries stored in `concrete_cube_tests`.

SUBDOMAIN (SIDEBAR): NCR RECORDS
* CARD 1: SITE DEFECT & NON-CONFORMITY TRACKER
  - UI Display: NCR #NCR-019: Inadequate rebar lap length on Column C-12. Corrective Action: Welding of additional splices per structural consultant directive.
  - Data Provenance: Maintained in MySQL `ncr_records` (`status = 'UNDER_RECTIFICATION'`).


================================================================================
DOMAIN: QA/QC ENGINEER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW & IS 456 INSPECTION CHECKLISTS
* CARD 1: QUALITY ASSURANCE COMPLIANCE SCORE
  - UI Display: Project Quality Score: 98.4% | Total Inspections Conducted: 84 | Open NCRs: 1.
  - User Action: Click "Conduct Scheduled Quality Audit" -> Selects structural element and fills standardized IS 456 checklist.
  - Data Provenance: Spring Boot QAQCController.getQualityMetrics(projectId) querying `qa_checklists` and `ncr_records`.

SUBDOMAIN (SIDEBAR): LAB TESTING & CUBE REGISTER
* COMPONENT: CUBE REGISTER & REBAR TENSILE TEST DESK
  - UI Display:
    * Specimen ID: CUBE-M35-202-A | Casting Date: 02-Nov-2026 | Testing Date: 30-Nov-2026 (28 Days).
    * Gauge Load: 864 kN -> Compressive Strength: 38.4 MPa -> Status: Passed.
  - User Action: Input testing machine breaking load, upload lab report, and click "Certify Strength & Archive Test".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Concrete poured during pour card execution. 6 cube samples cast per 50 m³.
    2. Endpoint: POST /api/qa/cubes/test-result.
    3. Database Table: MySQL `concrete_cube_tests` (`id`, `pour_id`, `test_age_days = 28`, `breaking_load_kn`, `compressive_strength_mpa`, `passed = 1`).
    4. Downstream Impact: Completes Task 3 in Project Manager Command Tasks Ledger ("Review QC concrete cube tests").

SUBDOMAIN (SIDEBAR): NCR CENTER (NON-CONFORMITY REPORTS)
* COMPONENT: FORMAL NCR ISSUANCE & RECTIFICATION WORKFLOW
  - UI Display: NCR Issuance Desk with severity grading (Minor, Major, Critical). Includes photographic evidence attachment.
  - User Action: Issue formal NCR against Subcontractor with mandatory 48-hour rectification window.
  - Data Provenance: Updates MySQL `ncr_records` and places a financial hold on the subcontractor's pending progress claim.

SUBDOMAIN (SIDEBAR): SAFETY AUDITS
* CARD 1: ENVIRONMENTAL HEALTH & SAFETY (EHS) SCORECARD
  - UI Display: Scaffolding inspections, edge protection guardrails, electrical distribution board earth-leakage circuit breakers (ELCB) verification.
  - Data Provenance: Stored in MySQL `ehs_safety_audits`.


================================================================================
DOMAIN: QUANTITY SURVEYOR (QS)
================================================================================

SUBDOMAIN (SIDEBAR): COST CONTROL CENTER (BOQ GENERATOR)
* COMPONENT: BILL OF QUANTITIES (BOQ) MASTER
  - UI Display: Itemized structural, finishing, and plumbing lines (e.g., Item 2.4: Supplying and placing M35 grade RMC concrete - 4,800 m³ @ ₹ 6,800 / m³ = ₹ 3.26 Cr).
  - User Action: Add BOQ line items or import standard CPWD / State PWD schedule of rates.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Derived from 2D/3D CAD drawings during tender and pre-construction stages.
    2. Database Table: MySQL `boq_items` (`id`, `project_id`, `item_code`, `description`, `uom`, `tender_qty`, `unit_rate`, `total_amount`).
    3. Downstream Impact: Forms the baseline against which Subcontractor Measurement Book entries are certified and billed.

SUBDOMAIN (SIDEBAR): EARTHWORK EXCAVATION MEASUREMENTS
* CARD 1: DIGITAL SPOT LEVEL & SIMPSON'S RULE VOLUME CALCULATOR
  - UI Display: Initial ground levels vs final basement excavated levels. Computed volume: 24,500 m³.
  - User Action: Verify surveyor total station level sheets and lock excavation quantities.
  - Data Provenance: Sourced from MySQL `earthwork_measurements`. Completes Task 1 in PM Command Tasks Ledger.

SUBDOMAIN (SIDEBAR): MATERIAL RATE ANALYSIS MASTER
* CARD 1: INGREDIENT & LABOR CONSTANTS BREAKDOWN
  - UI Display: Comprehensive cost breakdown for 1 m³ of RCC work (Cement: 7.2 bags, River Sand: 0.45 m³, Coarse Agg: 0.85 m³, Labor: 0.8 mason-days).
  - Data Provenance: Managed in MySQL `rate_analysis_masters`. Used to evaluate subcontractor variation claims.

SUBDOMAIN (SIDEBAR): SUBCONTRACTOR MB CERTIFICATION
* COMPONENT: DIGITAL MEASUREMENT BOOK (MB) VERIFICATION DESK
  - UI Display: Measurement Book Entry #MB-104 submitted by Concrete Specialist.
    * Claimed Quantity: 450 m³ slab casting.
    * QS Verified Quantity: 420 m³ (Deductions: Open stairwell cutout 30 m³ not deducted in initial claim).
  - User Action: Click "Certify 420 m³ & Release for RA Billing".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Role: Subcontractor submits measurements via Subcontractor Portal.
    2. Endpoint: POST /api/qs/mb/certify.
    3. Database Table: MySQL `mb_entries` (`id`, `contract_id`, `claimed_qty`, `certified_qty`, `qs_id`, `status = 'CERTIFIED'`).
    4. Downstream Impact: Enables the Subcontractor to generate Progress Claim #SC-104 and pushes certified liability into Finance Accounts Payables.

SUBDOMAIN (SIDEBAR): RETENTION BALANCE ACCOUNTING
* CARD 1: 5% STATUTORY DEFECT RETENTION MONEY LEDGER
  - UI Display: Subcontractor Voltech Total Retention Withheld: ₹ 18.4 Lakhs (Scheduled release: 50% on Virtual Completion, 50% post Defect Liability Period).
  - Data Provenance: Auto-calculated during RA claim certification and stored in MySQL `subcontractor_retentions`.


================================================================================
DOMAIN: PROCUREMENT MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): INVENTORY OVERVIEW
* CARD 1: ROLLING RAW MATERIAL BUFFER MONITOR
  - UI Display: TMT Steel Fe550D: 14 MT (Critical Buffer) | Cement OPC 53: 850 Bags (Safe) | Coarse Aggregate: 120 m³ (Reorder Threshold Reached).
  - Data Provenance: Real-time balance computed in MySQL `inventory_balances` table.

SUBDOMAIN (SIDEBAR): STOCK LEDGER & REORDER POINT ALERTS
* COMPONENT: AUTOMATED REORDER POINT (ROP) TRIGGER
  - UI Display: Alert Banner: "Rebar 12mm stock < 15 MT minimum safety buffer at Porur Site".
  - User Action: Click "Create Multi-Vendor RFQ" -> Auto-populates RFQ with approved specifications.
  - Data Provenance: Evaluated by background Spring Boot scheduled task comparing current inventory against `safety_stock_threshold` in `inventory_balances`.

SUBDOMAIN (SIDEBAR): PURCHASE REQUISITIONS (PR)
* COMPONENT: SITE MATERIAL REQUISITION PROCESSING
  - UI Display: PR #PR-STEEL-42MT: 42 Metric Tons Fe550D TMT Steel requested by Senior Site Engineer. Status: Approved by PM.
  - User Action: Click "Issue Request for Quotation (RFQ)".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Site Engineer submits PR when pour card scheduling requires rebar. PM authorizes PR in Task 2.
    2. Database Table: MySQL `material_requisitions` (`id`, `project_id`, `material_code`, `quantity`, `uom`, `status = 'PM_AUTHORIZED'`).
    3. Downstream Impact: Moves to Procurement Manager's active bidding pipeline.

SUBDOMAIN (SIDEBAR): RFQ CONTROL CENTER
* COMPONENT: REQUEST FOR QUOTATION (RFQ) DISPATCH & BID COMPARISON
  - UI Display: Comparative bid matrix across 3 approved vendors:
    * Tata Tiscon: ₹ 61,200 / MT (Lead time: 3 days)
    * JSW Steel: ₹ 58,500 / MT (Lead time: 4 days) - L1 Bidder
    * SAIL: ₹ 59,800 / MT (Lead time: 7 days)
  - User Action: Select L1 Bidder (JSW Steel) and click "Generate Purchase Order".
  - Data Provenance: Vendor quotations submitted via Vendor Portal and stored in MySQL `rfq_bids`.

SUBDOMAIN (SIDEBAR): PURCHASE ORDERS ENGINE
* COMPONENT: PURCHASE ORDER (PO) GENERATOR & ISSUANCE
  - UI Display: PO #PO-991 issued to JSW Steel Ltd. Total: ₹ 24.57 Lakhs + 18% GST. Commercial terms: 30 days credit post weighbridge verification.
  - User Action: Sign PO digitally and transmit to Vendor Portal.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Endpoint: POST /api/procurement/po/create.
    2. Database Table: MySQL `purchase_orders` (`id`, `po_number`, `vendor_id`, `project_id`, `total_amount`, `gst_amount`, `status = 'ISSUED'`).
    3. Downstream Impact: Dispatches PO notification to Vendor Portal and provisions expected delivery gate pass in Store Manager's weighbridge system.

SUBDOMAIN (SIDEBAR): VENDOR MANAGEMENT & RATING SCORECARDS
* CARD 1: VENDOR PERFORMANCE SCORECARDS
  - UI Display: JSW Steel Score: 4.9 / 5.0 (On-Time Delivery: 98%, Material Test Compliance: 100%, Price Competitiveness: 95%).
  - Data Provenance: Dynamically computed from delivery turnaround times and QA/QC lab test pass rates in MySQL `vendor_ratings`.


================================================================================
DOMAIN: STORE MANAGER & WEIGHBRIDGE
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW & BIN CARD INVENTORY
* CARD 1: PHYSICAL WAREHOUSE STOCK STATUS
  - UI Display: Active Store Bins: 28 | SKUs tracked: 342 | Today's Inward Receipts: 4 consignments.
  - Data Provenance: Sourced from MySQL `store_bins` and `stock_transactions`.

SUBDOMAIN (SIDEBAR): GOODS RECEIPT (GRN) & WEIGHBRIDGE GATE ENTRIES
* COMPONENT: WEIGHBRIDGE INTEGRATED GOODS RECEIPT NOTE (GRN)
  - UI Display:
    * Vehicle No: TN-09-CB-4819 | Material: 16mm TMT Rebar (Fe550D) | Vendor: JSW Steel Ltd.
    * Gross Weight: 42,480 kg | Tare Weight: 14,200 kg | Net Delivered Weight: 28,280 kg (28.28 MT).
    * Attached Mill Test Certificate (MTC) Heat No: HT-88219.
  - User Action: Verify physical consignment against PO #PO-991 and click "Generate Official GRN".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Truck arrival at site weighbridge security gate.
    2. Endpoint: POST /api/store/grn/create.
    3. Database Table: MySQL `goods_receipt_notes` (`id`, `po_id`, `vehicle_number`, `gross_weight`, `tare_weight`, `net_weight`, `mtc_doc_url`, `status = 'ACCEPTED'`).
    4. Downstream Impact:
       - Increments current physical stock in `inventory_balances` table.
       - Dispatches notification to QA/QC Engineer for coupon tensile testing.
       - Creates verified receipt record enabling Finance 3-way invoice matching.

SUBDOMAIN (SIDEBAR): INVENTORY BINS TRACKING
* CARD 1: WAREHOUSE BAY & YARD STORAGE ALLOCATION
  - UI Display: Rebar Yard Rack B-4: 28.28 MT placed | Cement Silo C-1: 850 bags stacked on timber pallets.
  - Data Provenance: Stored in MySQL `store_bins` (`bin_code`, `item_code`, `current_qty`).

SUBDOMAIN (SIDEBAR): INTER-SITE TRANSFER NOTES (STN)
* COMPONENT: MATERIAL DISPATCH BETWEEN PROJECTS
  - UI Display: STN #STN-041: Transfer 200 Heavy Duty Acrow Prop Jacks from OMR Site to Porur Site.
  - User Action: Click "Authorize Gate Pass & Dispatch".
  - Data Provenance: Managed in MySQL `stock_transfer_notes` (`source_project_id`, `dest_project_id`, `item_id`, `quantity`, `gate_pass_no`).


================================================================================
DOMAIN: SUBCONTRACTOR
================================================================================

SUBDOMAIN (SIDEBAR): MY CONTRACTS
* CARD 1: ACTIVE WORK ORDERS & SCOPE OF WORK
  - UI Display: Work Order #WO-CC-09: RCC Structural Works G+11 Floors (Contract Value: ₹ 4.80 Cr).
  - Data Provenance: Filtered from MySQL `subcontractor_contracts` where `subcontractor_id = logged_in_user_id`.

SUBDOMAIN (SIDEBAR): CREW ATTENDANCE
* COMPONENT: DAILY LABOR MOBILIZATION SUBMISSION
  - UI Display: Today's deployed workforce: 22 Bar Benders, 18 Shuttering Carpenters, 35 Concrete Helpers (Total: 75 personnel).
  - User Action: Click "Submit Daily Muster Roll to Workforce Manager".
  - Data Provenance: Sourced from MySQL `subcontractor_attendance`.

SUBDOMAIN (SIDEBAR): MEASUREMENT BOOK (MB) SUBMISSIONS
* COMPONENT: DAILY WORK MEASUREMENT SUBMISSION SHEET
  - UI Display: Entry Form: Location (Grid A1 to D4, 4th Floor Slab), Dimensions (Length: 32m, Width: 18m, Depth: 0.15m), Computed Volume: 86.4 m³.
  - User Action: Click "Submit Measurement Entry to Quantity Surveyor".
  - Data Provenance: Written to MySQL `mb_entries` (`status = 'PENDING_QS_VERIFICATION'`).

SUBDOMAIN (SIDEBAR): PROGRESS CLAIMS (RA BILLS)
* COMPONENT: RUNNING ACCOUNT (RA) BILL GENERATOR
  - UI Display: RA Claim #SC-104:
    * Gross Certified Work: ₹ 42,50,000
    * Less 5% Retention Money: -₹ 2,12,500
    * Less 2% TDS u/s 194C: -₹ 85,000
    * Less Previous Recoveries: -₹ 0
    * Net Payable Claim: ₹ 39,52,500
  - User Action: Click "Submit Final Invoice to Accounts Payables".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Generated from QS-certified Measurement Book entries.
    2. Endpoint: POST /api/subcontractor/claims/submit.
    3. Database Table: MySQL `subcontractor_claims` (`id`, `contract_id`, `gross_amount`, `retention_deduction`, `tds_deduction`, `net_payable`, `status = 'SUBMITTED'`).
    4. Downstream Impact: Appears directly in Finance & Accounts Payables ledger for 3-way matching and disbursal.

SUBDOMAIN (SIDEBAR): RETENTION MONEY LEDGER
* CARD 1: CUMULATIVE DEFECT RETENTION MONEY RESERVE
  - UI Display: Cumulative Retention Withheld: ₹ 14.8 Lakhs | Practical Completion Date: 30-Oct-2027.
  - Data Provenance: Sourced from MySQL `subcontractor_retentions`.


================================================================================
DOMAIN: FINANCE & ACCOUNTS
================================================================================

SUBDOMAIN (SIDEBAR): FINANCE LEDGER
* CARD 1: GENERAL LEDGER & CHART OF ACCOUNTS
  - UI Display: Real-time balance of Asset, Liability, Revenue, and Expense ledgers. Current Ratio: 1.73 | Quick Ratio: 1.42.
  - Data Provenance: Double-entry general ledger entries stored in MySQL `gl_entries`.

SUBDOMAIN (SIDEBAR): ACCOUNTS PAYABLES & 3-WAY MATCHING
* COMPONENT: 3-WAY MATCHING AUDIT ENGINE
  - UI Display: Verification Matrix:
    * Purchase Order #PO-991: ₹ 16,54,380 (28.28 MT @ ₹ 58,500)
    * Weighbridge GRN #GRN-441: 28.28 MT Net Weight Received
    * Vendor Tax Invoice #INV-8831: ₹ 16,54,380 (GSTIN matched, HSN 7214 matched)
    * Match Status: 100% PERFECT MATCH (0.00% Variance).
  - User Action: Click "Approve 3-Way Match & Generate Payment Voucher".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Processing: FinanceController.perform3WayMatch(invoiceId) checks PO, GRN, and Invoice values.
    2. Database Table: Updates `vendor_invoices.status = 'MATCHED'` and inserts record into `finance_vouchers` (`voucher_type = 'DEBIT'`, `amount = 1654380`, `status = 'PENDING_DISBURSAL'`).
    3. Downstream Impact: Queues invoice for digital payment clearance and reflects actual expenses in PM Budget Burn chart.

SUBDOMAIN (SIDEBAR): PAYOUT APPROVALS & DISBURSALS
* COMPONENT: PAYMENT RELEASE & BANK CLEARANCE
  - UI Display: Payment batch list: Vendor invoices, Subcontractor Claim #SC-104 (₹ 39,52,500).
  - User Action: Select payment method (NEFT / RTGS / Corporate Net Banking) and click "Disburse Payment".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Endpoint: POST /api/finance/vouchers/{id}/disburse.
    2. Database Table: MySQL `finance_vouchers` (`status = 'DISBURSED'`, `disbursed_at`, `bank_ref_no`).
    3. Downstream Impact:
       - Automatically completes Task 4 in Project Manager Command Tasks Ledger ("Process subcontractor billing claims").
       - Updates Subcontractor Claim status to `PAID` with transaction UTR number.

SUBDOMAIN (SIDEBAR): PROJECT COST CENTER ACCOUNTING
* CARD 1: COST PERFORMANCE INDEX (CPI) MATRIX
  - UI Display: Budgeted Cost of Work Performed (BCWP): ₹ 36.2 Cr vs Actual Cost of Work Performed (ACWP): ₹ 34.5 Cr -> CPI = 1.05.
  - Data Provenance: Sourced from `project_budgets` and posted debit vouchers in `finance_vouchers`.

SUBDOMAIN (SIDEBAR): TAX & STATUTORY COMPLIANCE
* CARD 1: GST & TDS STATUTORY LEDGER
  - UI Display: Input Tax Credit (ITC) Available: ₹ 48.2 Lakhs | TDS Payable u/s 194C: ₹ 4.8 Lakhs | ESI/PF Remittance Status: Reconciled.
  - Data Provenance: Stored in MySQL `tax_statutory_ledgers`.


================================================================================
DOMAIN: FINANCE DIRECTOR
================================================================================

SUBDOMAIN (SIDEBAR): CONSOLIDATED CASH FLOW FORECASTING
* CARD 1: 90-DAY ROLLING CORPORATE CASH RUNWAY
  - UI Display: Projected Client Handover Inflows: ₹ 34.5 Cr | Projected Vendor & Subcontractor Outflows: ₹ 28.2 Cr | Net Cash Surplus: ₹ 6.3 Cr.
  - User Action: Run Monte Carlo Liquidity Stress Test.
  - Data Provenance: Generated from CPM milestone billing dates in `project_milestones` and unbilled vendor PO commitments.

SUBDOMAIN (SIDEBAR): MULTI-BANK FACILITY & DEBT MANAGEMENT
* CARD 1: WORKING CAPITAL CREDIT LINES & BANK GUARANTEES (BG)
  - UI Display:
    * HDFC Bank Overdraft Line: ₹ 25.0 Cr Limit (₹ 14.2 Cr Utilized - Available: ₹ 10.8 Cr).
    * SBI Performance Bank Guarantee: ₹ 8.5 Cr issued in favor of Client Developer.
  - Data Provenance: Maintained in MySQL `bank_facilities`.

SUBDOMAIN (SIDEBAR): STATUTORY AUDIT & RERA ESCROW ACCOUNTS
* CARD 1: RERA 70:30 ESCROW ACCOUNT COMPLIANCE
  - UI Display: 70% Client Realization Ring-Fenced Account Balance: ₹ 42.8 Cr (Strictly allocated for site construction costs per RERA regulations).
  - Data Provenance: Sourced from MySQL `escrow_accounts`.


================================================================================
DOMAIN: WORKFORCE MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): WORKFORCE OVERVIEW & WORKER DATABASE
* CARD 1: SITE LABOR DEPLOYMENT REGISTER
  - UI Display: Active Construction Workers: 418 personnel (Carpenters: 110, Bar Benders: 85, Masons: 95, Helpers: 128).
  - Data Provenance: Sourced from MySQL `workers` table (`id`, `name`, `trade`, `daily_wage`, `aadhaar_hash`, `organization_id`).

SUBDOMAIN (SIDEBAR): BIOMETRIC MUSTER ROLLS
* COMPONENT: FACIAL RECOGNITION & BIOMETRIC TURNSTILE LOG
  - UI Display: Live turnstile clock-ins at site gates with timestamp and temperature screening.
  - User Action: Click "Generate Daily Biometric Muster Roll".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Edge IoT biometric turnstile scanner transmits payload via POST /api/workforce/punch.
    2. Database Table: MySQL `biometric_punches` (`worker_id`, `project_id`, `punch_time`, `punch_type = 'IN'`).
    3. Processing & Delivery: WorkforceManagerController.getDailyMuster(projectId, date) compiles shift hours.
    4. Downstream Impact: Forms the legal basis for contractor labor wage billing and DSR headcount validation.

SUBDOMAIN (SIDEBAR): MACRO GANG MOBILIZATION
* COMPONENT: LABOR GANG ASSIGNMENT GRID
  - UI Display: Gang #4 (Leader: Murugan, 35 personnel) assigned to 4th Floor Slab Shuttering.
  - User Action: Reassign Gang to critical path foundation activity.
  - Data Provenance: Managed in MySQL `workforce_gangs`.

SUBDOMAIN (SIDEBAR): SAFETY INDUCTION & COMPLIANCE TRACKING
* CARD 1: STATUTORY ESI / PF SAFETY PASSPORTS
  - UI Display: 100% Active workers verified with Aadhaar-linked ESI/PF Safety Passports and height-work fitness medical certificates.
  - Data Provenance: Verified in MySQL `worker_compliance_docs`.

SUBDOMAIN (SIDEBAR): LABOR PRODUCTIVITY OUTPUT INDEX
* CARD 1: TRADE-WISE EFFICIENCY SCORECARD
  - UI Display: Shuttering carpentry output: 4.8 m² / carpenter-day (Target: 4.5 m² - 106% Efficiency).
  - Data Provenance: Computed by joining daily DSR output with muster roll attendance.


================================================================================
DOMAIN: HR MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): CORPORATE EMPLOYEE DIRECTORY
* CARD 1: STAFF DIRECTORY & ORG CHART
  - UI Display: Active Staff: 128 corporate engineers, project managers, safety officers, and accountants.
  - Data Provenance: Sourced from MySQL `users` and `employees` tables.

SUBDOMAIN (SIDEBAR): LEAVE APPLICATION & APPROVAL WORKFLOW
* COMPONENT: EMPLOYEE LEAVE PORTAL
  - UI Display: Leave applications queue with delegate project assignment tracking.
  - User Action: Click "Approve Leave" -> Updates availability status.
  - Data Provenance: Stored in MySQL `leave_requests`.

SUBDOMAIN (SIDEBAR): PAYROLL & COMPLIANCE DESK
* CARD 1: MONTHLY SALARY MUSTER & STATUTORY DEDUCTIONS
  - UI Display: Monthly payroll run: Net Salary: ₹ 64.2 Lakhs | PF Contribution: ₹ 7.8 Lakhs | ESI: ₹ 2.1 Lakhs | TDS: ₹ 4.5 Lakhs.
  - Data Provenance: Managed in MySQL `payroll_runs`.


================================================================================
DOMAIN: SALES EXECUTIVE
================================================================================

SUBDOMAIN (SIDEBAR): DASHBOARD OVERVIEW
* CARD 1: MONTHLY SALES PIPELINE VELOCITY
  - UI Display: Active Inbound Inquiries: 64 | Site Visits Completed: 18 | Units Booked: 6 (Value: ₹ 6.8 Cr).
  - Data Provenance: Aggregated from MySQL `sales_bookings` and `crm_leads`.

SUBDOMAIN (SIDEBAR): MY LEADS & INBOUND SALES PIPELINE (CRM KANBAN)
* COMPONENT: VISUAL SALES PIPELINE KANBAN
  - UI Display: Drag-and-drop Kanban columns: New Inbound -> Contacted -> Site Visit Scheduled -> Commercial Proposal Sent -> Closed Won.
  - User Action: Drag lead to "Site Visit Scheduled" -> Prompts date/time picker and triggers automated WhatsApp invite.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Marketing ad webhooks capture lead and auto-assign via round-robin to Sales Executive.
    2. Database Table: MySQL `crm_leads` (`id`, `lead_name`, `phone`, `email`, `budget_range`, `stage`, `assigned_to_user_id`).
    3. Processing & Delivery: SalesExecutiveController.getMyLeads(userId) feeds Next.js Kanban board.

SUBDOMAIN (SIDEBAR): FOLLOW-UP CENTER & MEETING LOGS
* CARD 1: CLIENT CALL LOGS & WALKTHROUGH SCHEDULE
  - UI Display: Today's scheduled calls and calendar of on-site model apartment walkthroughs.
  - User Action: Log client interaction notes and set next follow-up reminder.
  - Data Provenance: Stored in MySQL `crm_interactions`.

SUBDOMAIN (SIDEBAR): PROPOSAL TRACKER & BUILDER
* COMPONENT: COMMERCIAL PROPOSAL GENERATOR
  - UI Display: Apartment Unit A-402 (1,450 sq.ft @ ₹ 7,200 / sq.ft = ₹ 1,04,40,000 + Covered Car Park ₹ 3,50,000 + Amenities ₹ 2,00,000 = ₹ 1,09,90,000).
  - User Action: Click "Generate RERA-Compliant Proposal PDF".
  - Data Provenance: Dynamically generated by fetching base square foot rates from `unit_inventory` and compiling into `proposals`.

SUBDOMAIN (SIDEBAR): UNIT AVAILABILITY & FLOOR PLAN MATRIX
* COMPONENT: COLOR-CODED INTERACTIVE FLOOR PLAN MATRIX
  - UI Display: Tower A & B Floor Grid:
    * Green: Available (18 units)
    * Red: Sold & Registered (64 units)
    * Yellow: Blocked with Advance Token (4 units)
  - Data Provenance: Queried from MySQL `unit_inventory` (`unit_number`, `floor_no`, `bua_sqft`, `status`).

SUBDOMAIN (SIDEBAR): BOOKING TOKEN & ADVANCE PAYMENT
* COMPONENT: BOOKING TOKEN CONFIRMATION
  - UI Display: Booking Token #BK-402: ₹ 1,00,000 paid via Razorpay Payment Gateway.
  - User Action: Upload Client KYC (Aadhaar / PAN) and click "Lock Unit & Issue Provisional Booking Letter".
  - Data Provenance: Updates MySQL `unit_inventory.status = 'BLOCKED'` and creates transaction in `sales_bookings`.


================================================================================
DOMAIN: MARKETING MANAGER
================================================================================

SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY & AD BUDGET ALLOCATOR
* CARD 1: BLENDED ACQUISITION METRICS
  - UI Display: Total Monthly Ad Spend: ₹ 8,50,000 | Blended Customer Acquisition Cost (CAC): ₹ 24,500 | Pipeline Value Generated: ₹ 18.2 Cr.
  - User Action: Adjust channel budget allocations (e.g., reallocate ₹ 1.5L from Print Media to Meta Ads).
  - Data Provenance: Managed in MySQL `marketing_campaigns`.

SUBDOMAIN (SIDEBAR): CAMPAIGN MANAGEMENT & ROAS / CPL
* CARD 1: MULTI-CHANNEL CAMPAIGN PERFORMANCE
  - UI Display: Google Search Ads (CPL: ₹ 420, ROAS: 6.8x) | Meta Lead Ads (CPL: ₹ 680, ROAS: 4.2x) | Property Portals (CPL: ₹ 850).
  - Data Provenance: Ingested via marketing APIs and stored in MySQL `campaign_metrics`.

SUBDOMAIN (SIDEBAR): LEAD GENERATION CENTER & WEBHOOKS
* CARD 1: INBOUND WEBHOOK INGESTION ENGINE
  - UI Display: Real-time event log receiving leads from 99acres, MagicBricks, Housing.com, and Google Ads.
  - Data Provenance: Ingested via POST /api/webhooks/leads and stored in `crm_leads`.

SUBDOMAIN (SIDEBAR): BRAND ASSETS & CREATIVE LIBRARY
* CARD 1: MARKETING ASSETS & PROJECT BROCHURES
  - UI Display: High-resolution brochures, 4K walkthrough video reels, approved marketing layouts.
  - Data Provenance: Stored in MySQL `marketing_assets`.


================================================================================
DOMAIN: DIGITAL MARKETING TEAM LEAD (TL)
================================================================================

SUBDOMAIN (SIDEBAR): CAMPAIGN ROSTER & AUDIENCE TARGETING
* CARD 1: CAMPAIGN CONFIGURATION DESK
  - UI Display: Active PPC Campaigns, custom audience segments (High-Net-Worth Individuals, IT corridor professionals).
  - User Action: Authorize ad copy variations and launch A/B split tests.
  - Data Provenance: Sourced from `campaign_audiences`.

SUBDOMAIN (SIDEBAR): TEAM PERFORMANCE & LEAD QUALIFICATION
* CARD 1: LEAD ASSIGNMENT & CALL-BACK SLA
  - UI Display: Average lead response time: 8 minutes (Target: < 15 mins) | Sales qualification rate: 34%.
  - Data Provenance: Computed by comparing lead ingestion timestamp against first sales interaction timestamp in `crm_interactions`.


================================================================================
DOMAIN: DIGITAL MARKETING EXECUTIVE
================================================================================

SUBDOMAIN (SIDEBAR): SOCIAL MEDIA CONTENT SCHEDULER
* COMPONENT: SOCIAL CONTENT CALENDAR
  - UI Display: Scheduled posts across LinkedIn, Instagram, and YouTube (e.g., Drone construction progress video, customer handover reel).
  - User Action: Schedule post and tag project milestone.
  - Data Provenance: Stored in MySQL `marketing_calendar`.

SUBDOMAIN (SIDEBAR): PPC KEYWORD & BID OPTIMIZATION
* CARD 1: SEARCH KEYWORD BID DESK
  - UI Display: High-intent keywords ("Luxury 3BHK OMR Chennai", "Ready to move flats Porur") with click-through rates (CTR) and Cost per Click (CPC).
  - Data Provenance: Ingested from Google Ads API into `ppc_keywords`.

SUBDOMAIN (SIDEBAR): WEBSITE HEALTH & SEO AUDITOR
* CARD 1: LANDING PAGE CONVERSION & CORE WEB VITALS
  - UI Display: Page Speed: 96 / 100 | Landing page visitor-to-lead conversion rate: 4.8%.
  - Data Provenance: Sourced from `seo_analytics`.


================================================================================
DOMAIN: CUSTOMER / CLIENT / PROPERTY BUYER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW (MILESTONE TRACKER)
* CARD 1: UNIT CONSTRUCTION MILESTONE TRACKER
  - UI Display: Apartment B-801 (8th Floor) | Project: BuildCon OMR Heights | Stage: 8th Floor Slab Completed (62% Overall Completion).
  - Data Provenance: Filtered view of `projects` and `client_milestones` linked to client's registered booking ID.

SUBDOMAIN (SIDEBAR): CONSTRUCTION STAGES & PHOTOS
* CARD 1: VERIFIED FIELD PHOTO STREAM
  - UI Display: Curated, date-stamped high-definition photos showing rebar work, brick masonry, and internal plastering of client's specific floor.
  - Data Provenance: Selected by PM from `site_photos` with flag `client_visible = 1`.

SUBDOMAIN (SIDEBAR): INVOICES & PAYMENTS
* COMPONENT: INSTALLMENT PAYMENT SCHEDULE & PAYMENT GATEWAY
  - UI Display: Milestone Demand Notice #DN-05: ₹ 10,80,000 (Payable upon 8th Floor Slab completion).
  - User Action: Click "Pay via Net Banking / UPI" -> Opens secure Razorpay gateway.
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: PM generates Client RA Bill; Finance verifies and issues demand notice.
    2. Database Table: MySQL `client_invoices` (`id`, `client_id`, `milestone_name`, `amount`, `due_date`, `status = 'PENDING'`).
    3. Downstream Impact: Payment success webhook updates `client_invoices.status = 'PAID'` and logs receipt voucher in Finance.

SUBDOMAIN (SIDEBAR): 3D BLUEPRINTS & BIM VIEWER
* COMPONENT: INTERACTIVE 3D ARCHITECTURAL RENDERS
  - UI Display: Full 3D interactive model allowing the buyer to rotate and walk through their purchased apartment layout.
  - Data Provenance: Loaded from CAD/BIM model files in MySQL `bim_models`.

SUBDOMAIN (SIDEBAR): SNAG & WARRANTY (5-YEAR DLP)
* COMPONENT: DEFECT REPORTING & SNAG TICKETS
  - UI Display: Ticket #SN-04: Minor paint touch-up required in balcony. Status: Assigned to Site Engineer.
  - User Action: Log snag with photo attachment during pre-handover inspection.
  - Data Provenance: Maintained in MySQL `client_snag_tickets`.


================================================================================
DOMAIN: VENDOR / SUPPLIER
================================================================================

SUBDOMAIN (SIDEBAR): OVERVIEW
* CARD 1: SUPPLIER BUSINESS SNAPSHOT
  - UI Display: Open Purchase Orders: 2 | Consignments in Transit: 1 | Cleared Payments YTD: ₹ 1.48 Cr.
  - Data Provenance: Filtered for authenticated vendor ID from `purchase_orders` and `vendor_invoices`.

SUBDOMAIN (SIDEBAR): RFQ QUOTATIONS BIDDING
* COMPONENT: LIVE RFQ BIDDING DESK
  - UI Display: RFQ #RFQ-209: Supply of 42 Metric Tons Fe550D TMT Steel Rebar to Porur Site.
  - User Action: Enter unit rate (₹ 58,500 / MT), freight terms, delivery lead time (4 days), and click "Submit Sealed Commercial Bid".
  - HOW THE DATA COMES HERE (DATA PROVENANCE):
    1. Originating Trigger: Procurement Manager publishes RFQ.
    2. Endpoint: POST /api/vendor/bids/submit.
    3. Database Table: MySQL `rfq_bids` (`id`, `rfq_id`, `vendor_id`, `rate_per_unit`, `lead_time_days`, `total_amount`).
    4. Downstream Impact: Quotation is immediately visible in Procurement Manager's L1 comparative evaluation grid.

SUBDOMAIN (SIDEBAR): PURCHASE ORDERS ACKNOWLEDGMENT & STAGING
* CARD 1: CONFIRMED PURCHASE ORDERS
  - UI Display: PO #PO-991 signed by BuildCon Procurement Manager.
  - User Action: Click "Acknowledge PO & Confirm Dispatch Date".
  - Data Provenance: Updates MySQL `purchase_orders.vendor_acknowledged = 1`.

SUBDOMAIN (SIDEBAR): DELIVERY CHALLANS & MTC UPLOAD
* COMPONENT: PRE-GATE DISPATCH TELEMETRY SUBMISSION
  - UI Display: Enter Truck Registration Number (TN-09-CB-4819), Driver Mobile, and upload Mill Test Certificate (MTC).
  - User Action: Click "Transmit Gate Dispatch Pass".
  - Data Provenance: Creates pre-arrival record in MySQL `delivery_challans` that pre-fills Store Manager's weighbridge form.

SUBDOMAIN (SIDEBAR): PAYMENTS & INVOICES
* COMPONENT: TAX INVOICE SUBMISSION DESK
  - UI Display: Upload GST Tax Invoice with IRN QR Code linked to PO #PO-991 and Weighbridge GRN #GRN-441.
  - Data Provenance: Stored in MySQL `vendor_invoices` for Finance 3-way matching.


================================================================================
DOMAIN: SUPER ADMIN
================================================================================

SUBDOMAIN (SIDEBAR): SYSTEM OVERVIEW
* CARD 1: MULTI-TENANT CLUSTER TELEMETRY
  - UI Display: Active Tenant Organizations: 14 | Total Registered Users: 1,840 | MySQL Connection Pool Latency: 4ms | Redis Cache Hit Ratio: 98.6%.
  - Data Provenance: Real-time Spring Boot Actuator telemetry metrics (/actuator/metrics).

SUBDOMAIN (SIDEBAR): MULTI-TENANT ORGANIZATION MANAGEMENT
* COMPONENT: TENANT ONBOARDING & PROVISIONING ENGINE
  - UI Display: Organization Master Table (BuildWell Constructions Ltd - Tenant ID: 1, Plan: Enterprise Unlimited).
  - User Action: Click "Provision New Enterprise Tenant Workspace".
  - Data Provenance: Writes to MySQL `organizations` and runs automated Flyway/Liquibase schema migrations.

SUBDOMAIN (SIDEBAR): ROLE-BASED ACCESS CONTROL (RBAC)
* COMPONENT: GRANULAR PERMISSION MATRIX
  - UI Display: Interactive security grid mapping 24 distinct roles to 140+ granular authorities (e.g., ROLE_PM: CAN_APPROVE_PR, ROLE_FINANCE: CAN_DISBURSE_PAYMENT).
  - User Action: Toggle permission checkboxes and click "Update Global Security Policy".
  - Data Provenance: Managed in MySQL `roles`, `permissions`, and `role_permissions`.

SUBDOMAIN (SIDEBAR): JWT AUTHENTICATION & SESSION GUARDS
* CARD 1: ACTIVE CRYPTOGRAPHIC SESSIONS & TOKEN ROTATION
  - UI Display: Active JWT sessions, token revocation blacklist in Redis, rate-limiting intrusion prevention triggers.
  - Data Provenance: Spring Security filter chain logs.

SUBDOMAIN (SIDEBAR): TAMPER-PROOF DATABASE AUDIT TRAIL (CDC)
* COMPONENT: CHANGE DATA CAPTURE (CDC) AUDIT LOG
  - UI Display: Immutable audit trail of every financial transaction, PO creation, and progress claim modification with client IP and pre/post values.
  - Data Provenance: Sourced from MySQL `audit_logs` table via Spring JPA @EntityListeners(AuditingEntityListener.class).

SUBDOMAIN (SIDEBAR): CROSS-ROLE NOTIFICATION BELL FEEDS
* CARD 1: SYSTEM NOTIFICATION DISPATCHER
  - UI Display: Real-time WebSocket notification pipeline dispatching alerts across departments upon task transitions.
  - Data Provenance: Maintained in MySQL `notifications` and broadcast via Spring WebSocket STOMP.
"""

def update_docx(docx_path):
    print(f"Updating DOCX at: {docx_path}")
    doc = docx.Document()
    
    # Page setup - Margins 0.75 in
    for section in doc.sections:
        section.top_margin = Inches(0.75)
        section.bottom_margin = Inches(0.75)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)
        
    # Styles
    title_p = doc.add_paragraph()
    title_run = title_p.add_run("BuildCon ERP - Enterprise System Specification & Complete Individual Role Workflow")
    title_run.font.name = 'Calibri'
    title_run.font.size = Pt(20)
    title_run.font.bold = True
    title_run.font.color.rgb = RGBColor(15, 23, 42) # Slate 900
    
    sub_p = doc.add_paragraph()
    sub_run = sub_p.add_run("Strictly Separated Individual Role Domains with Real Sidebar Mappings, Inspection Modals & End-to-End Data Provenance\n")
    sub_run.font.name = 'Calibri'
    sub_run.font.size = Pt(11)
    sub_run.font.color.rgb = RGBColor(71, 85, 105) # Slate 600

    # Meta Table
    table = doc.add_table(rows=4, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_data = [
        ("Organization", "BuildWell Constructions Ltd (orgId: 1)"),
        ("Architecture", "Next.js 14 App Router + Spring Boot 3.2.0 + MySQL 8.0 Multi-Tenant + FastAPI AI"),
        ("Official Git Repository", "https://github.com/sathiyazenelait-spec/erp_construction.git"),
        ("Total Individual Role Domains", "24 Roles (Strictly Separated, Zero Combining)")
    ]
    for i, (k, v) in enumerate(meta_data):
        row = table.rows[i]
        c0, c1 = row.cells[0], row.cells[1]
        c0.text = k
        c1.text = v
        c0.paragraphs[0].runs[0].font.bold = True
        c0.paragraphs[0].runs[0].font.size = Pt(9.5)
        c1.paragraphs[0].runs[0].font.size = Pt(9.5)
        
    doc.add_paragraph() # Spacing
    
    lines = WORKFLOW_SPECIFICATION_TEXT.split('\n')
    for line in lines:
        if line.startswith("DOMAIN:"):
            h1 = doc.add_heading(level=1)
            r = h1.add_run(line)
            r.font.name = 'Calibri'
            r.font.size = Pt(15)
            r.font.bold = True
            r.font.color.rgb = RGBColor(30, 58, 138) # Dark Blue
        elif line.startswith("SUBDOMAIN (SIDEBAR):"):
            h2 = doc.add_heading(level=2)
            r = h2.add_run(line)
            r.font.name = 'Calibri'
            r.font.size = Pt(12)
            r.font.bold = True
            r.font.color.rgb = RGBColor(14, 116, 144) # Cyan 700
        elif line.startswith("* CARD") or line.startswith("* COMPONENT"):
            p = doc.add_paragraph()
            r = p.add_run(line)
            r.font.name = 'Calibri'
            r.font.size = Pt(10.5)
            r.font.bold = True
            r.font.color.rgb = RGBColor(15, 23, 42)
        elif line.startswith("================================================================================"):
            p = doc.add_paragraph()
            r = p.add_run("―" * 55)
            r.font.color.rgb = RGBColor(203, 213, 225)
        else:
            p = doc.add_paragraph()
            r = p.add_run(line)
            r.font.name = 'Calibri'
            r.font.size = Pt(9.5)
            if "HOW THE DATA COMES HERE" in line:
                r.font.bold = True
                r.font.color.rgb = RGBColor(180, 83, 9) # Amber 700
                
    doc.save(docx_path)
    print(f"Saved DOCX to: {docx_path}")

def main():
    root_dir = r"c:\Users\DELL\Documents\erp_construction_project"
    public_dir = os.path.join(root_dir, "erp_construction_project", "buildcon-erp", "public")
    artifact_dir = r"C:\Users\DELL\.gemini\antigravity\brain\2b854b08-d727-425c-b15c-d6b49951d524"

    # 1. Plain text file
    txt_path = os.path.join(root_dir, "BuildCon_ERP_Complete_Full_Workflow_Document.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(WORKFLOW_SPECIFICATION_TEXT)
    print(f"Text file written to: {txt_path} ({len(WORKFLOW_SPECIFICATION_TEXT)} chars)")

    # 2. Markdown file in root
    md_path = os.path.join(root_dir, "BuildCon_ERP_Complete_Full_Workflow_Document.md")
    with open(md_path, "w", encoding="utf-8") as f:
        f.write(WORKFLOW_SPECIFICATION_TEXT)
    print(f"Markdown file written to: {md_path}")

    # 3. Markdown file in artifact dir
    artifact_md = os.path.join(artifact_dir, "BuildCon_ERP_Complete_Full_Workflow_Document.md")
    with open(artifact_md, "w", encoding="utf-8") as f:
        f.write(WORKFLOW_SPECIFICATION_TEXT)
    print(f"Artifact written to: {artifact_md}")

    # 4. Copy text to public folder if accessible
    try:
        shutil.copyfile(txt_path, os.path.join(public_dir, "BuildCon_ERP_Complete_Full_Workflow_Document.txt"))
        shutil.copyfile(md_path, os.path.join(public_dir, "BuildCon_ERP_Complete_Full_Workflow_Document.md"))
        print("Copied to public folder successfully.")
    except Exception as e:
        print(f"Warning copying to public: {e}")

    # 5. Update DOCX
    docx_root = os.path.join(root_dir, "flowchart_and_demostration_and_source_code.docx")
    try:
        update_docx(docx_root)
    except Exception as e:
        print(f"Error writing root docx: {e}")

    docx_sub = os.path.join(root_dir, "erp_construction_project", "flowchart_and_demostration_and_source_code.docx")
    try:
        update_docx(docx_sub)
    except Exception as e:
        print(f"Error writing sub docx: {e}")

if __name__ == "__main__":
    main()
