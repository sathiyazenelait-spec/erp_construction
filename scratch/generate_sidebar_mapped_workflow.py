# -*- coding: utf-8 -*-
"""
BuildCon ERP - Real Sidebar-Mapped Workflow Generator
Maps:
  Domain = The Role (Chairman, PM, QS, Procurement, Store, Site Supervisor, QA/QC, Finance, HR, Workforce, Sales, Marketing, Client, Vendor, Super Admin)
  Subdomain = The Real Sidebar Navigation Items in the Dashboard of that role
  Cards / Views = The UI components, tables, modals, and dossiers on that sidebar page
  Data Provenance = How the data comes here (Upstream Role, DB Tables, Spring Boot API, Downstream Effect)
"""

import os
import sys
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

BASE_DIR = r"c:\Users\DELL\Documents\erp_construction_project"
PROJECT_DIR = os.path.join(BASE_DIR, "erp_construction_project")
PUBLIC_DIR = os.path.join(PROJECT_DIR, "buildcon-erp", "public")
ARTIFACT_DIR = r"C:\Users\DELL\.gemini\antigravity\brain\2b854b08-d727-425c-b15c-d6b49951d524"

TEXT_PATH = os.path.join(BASE_DIR, "BuildCon_ERP_Complete_Full_Workflow_Document.txt")
MD_PATH = os.path.join(BASE_DIR, "BuildCon_ERP_Complete_Full_Workflow_Document.md")
ARTIFACT_MD_PATH = os.path.join(ARTIFACT_DIR, "BuildCon_ERP_Complete_Full_Workflow_Document.md")
DOCX_PATHS = [
    os.path.join(BASE_DIR, "flowchart_and_demostration_and_source_code.docx"),
    os.path.join(PROJECT_DIR, "flowchart_and_demostration_and_source_code.docx")
]

script_content = '''# BUILDCON ERP — COMPLETE ROLE & REAL SIDEBAR WORKFLOW SPECIFICATION

**Document Architecture:** Role-Based Domain Hierarchy with Dashboard Sidebar Mapping  
**Structure Rule:** Domain = The Role | Subdomain = Real Sidebar Navigation Item in Dashboard  
**Compliance Standards:** IS 456:2000, IS 1786, CPWD MB, RERA Section 4, GST 18%, TDS Section 194C/J  
**Official Repository:** https://github.com/sathiyazenelait-spec/erp_construction.git  

================================================================================
TABLE OF DOMAINS (ROLES) & SUBDOMAINS (REAL DASHBOARD SIDEBAR ITEMS):
================================================================================
1. DOMAIN: CHAIRMAN & MANAGING DIRECTOR
   - Subdomain (Sidebar): Executive Summary
   - Subdomain (Sidebar): Capex Approval Engine
   - Subdomain (Sidebar): Predictive Delay Hotspots
   - Subdomain (Sidebar): Executive P&L & EBITDA Margin Monitor
   - Subdomain (Sidebar): Urgent Strategic Interventions
   - Subdomain (Sidebar): Consolidated Milestone Tracker
   - Subdomain (Sidebar): Investment & Safety Center

2. DOMAIN: PROJECT DIRECTOR & BUSINESS DIRECTOR
   - Subdomain (Sidebar): Portfolio Overview & Multi-Site Register
   - Subdomain (Sidebar): Project Initializer Form (Create Project)
   - Subdomain (Sidebar): Budget & Scope Allocator (WBS Cost Centers)
   - Subdomain (Sidebar): Baseline Gantt Scheduler (CPM Timeline)
   - Subdomain (Sidebar): Tender Initializer & Bidding Desk
   - Subdomain (Sidebar): Multi-Project Cost Benchmarks

3. DOMAIN: PROJECT MANAGER
   - Subdomain (Sidebar): Executive Summary Dossier
   - Subdomain (Sidebar): Project Command Center (Interactive Task Ledger)
   - Subdomain (Sidebar): Budget Monitoring (Budget Burn MTD Area Chart)
   - Subdomain (Sidebar): Subcontractor Management (Progress Ratings)
   - Subdomain (Sidebar): Progress Monitoring & Progress Claim Builder
   - Subdomain (Sidebar): Approval Center
   - Subdomain (Sidebar): Document Control & GFC Blueprint Vault
   - Subdomain (Sidebar): BOQ Tracking & Change Orders
   - Subdomain (Sidebar): Risk Center & Critical Path Delays
   - Subdomain (Sidebar): Leave Requests & Handover Approvals

4. DOMAIN: QUANTITY SURVEYOR (QS)
   - Subdomain (Sidebar): Cost Control Center (BOQ Generator)
   - Subdomain (Sidebar): Earthwork & Excavation Measurements
   - Subdomain (Sidebar): Material Rate Analysis Master
   - Subdomain (Sidebar): Subcontractor Measurement Book (MB) Certification
   - Subdomain (Sidebar): Retention Balance Accounting

5. DOMAIN: PROCUREMENT MANAGER
   - Subdomain (Sidebar): Inventory Overview & Safety Thresholds
   - Subdomain (Sidebar): Stock Ledger & Reorder Point Alerts
   - Subdomain (Sidebar): Purchase Requisitions (Site Indents vs BOQ)
   - Subdomain (Sidebar): RFQ Control Center (Vendor Bidding Desk)
   - Subdomain (Sidebar): Purchase Orders Engine (PO Generation)
   - Subdomain (Sidebar): Vendor Management & Rating Scorecards

6. DOMAIN: STORE MANAGER & WEIGHBRIDGE
   - Subdomain (Sidebar): Overview & Bin Card Inventory
   - Subdomain (Sidebar): Goods Receipt (GRN) & Weighbridge Gate Entries
   - Subdomain (Sidebar): Inventory Bins Tracking (Cement, Steel, Aggregates)
   - Subdomain (Sidebar): Inter-Site Transfer Notes (STN)

7. DOMAIN: SITE SUPERVISOR & CONSTRUCTION MANAGER
   - Subdomain (Sidebar): Daily Logs & Daily Site Reports (DSR)
   - Subdomain (Sidebar): Live Field Photo Telemetry
   - Subdomain (Sidebar): AI Computer Vision Safety & Quality Audits
   - Subdomain (Sidebar): Productivity Index (CPWD Output Benchmarks)
   - Subdomain (Sidebar): Heavy Equipment & Machinery Running Logs
   - Subdomain (Sidebar): Daily Site Diary Submissions

8. DOMAIN: SENIOR SITE ENGINEER
   - Subdomain (Sidebar): Blueprint Catalog & 2D/3D CAD Drawing Vault
   - Subdomain (Sidebar): Quality Control & Concrete Pour Cards (Slump Tests)
   - Subdomain (Sidebar): BIM Coordination & Clash Detection
   - Subdomain (Sidebar): Cube Testing Logs (Compression Breaks)
   - Subdomain (Sidebar): NCR Records (Field Non-Conformities)

9. DOMAIN: QA/QC ENGINEER
   - Subdomain (Sidebar): Overview & Inspection Checklists (IS 456)
   - Subdomain (Sidebar): Lab Testing & Concrete Cube Register (38.4 MPa Breaks)
   - Subdomain (Sidebar): NCR Center (Defect Issuance, Rectification & Signoff)
   - Subdomain (Sidebar): Safety Audits & Compliance Passport Verification

10. DOMAIN: SUBCONTRACTOR PORTAL
    - Subdomain (Sidebar): My Contracts & Trade Packages
    - Subdomain (Sidebar): Crew Attendance & Gang Headcount
    - Subdomain (Sidebar): Measurement Book (MB) Submissions
    - Subdomain (Sidebar): Progress Claims (Running Account RA Bills)
    - Subdomain (Sidebar): Retention Money Ledger & Maturing Releases

11. DOMAIN: FINANCE & ACCOUNTS / FINANCE DIRECTOR
    - Subdomain (Sidebar): Finance Ledger & General Accounting
    - Subdomain (Sidebar): Accounts Payables & 3-Way Matching (PO vs GRN vs Invoice)
    - Subdomain (Sidebar): Payout Approvals & Disbursals (NEFT/RTGS & TDS)
    - Subdomain (Sidebar): Project Cost Center Accounting (WBS Budget vs Actual)
    - Subdomain (Sidebar): Tax & Statutory Compliance (TDS 194C/J, GSTR-2B)
    - Subdomain (Sidebar): Cash Flow Forecast (AI 90-Day Liquidity Run)
    - Subdomain (Sidebar): Multi-Bank Facility & Bank Guarantees (BGs, LCs)

12. DOMAIN: WORKFORCE MANAGER & HR MANAGER
    - Subdomain (Sidebar): Workforce Overview & Worker Database
    - Subdomain (Sidebar): Headcount Audits & Biometric Attendance Muster
    - Subdomain (Sidebar): Macro Labor Gang Mobilization
    - Subdomain (Sidebar): Safety Passports & Tool-Box Talk Records
    - Subdomain (Sidebar): Corporate Employee Directory
    - Subdomain (Sidebar): Leave Applications & Handover Workflow
    - Subdomain (Sidebar): Labor Productivity Output Index

13. DOMAIN: COMMERCIAL SALES EXECUTIVE
    - Subdomain (Sidebar): Dashboard Overview & Lead Qualification
    - Subdomain (Sidebar): My Leads & Inbound Sales Pipeline (CRM Kanban)
    - Subdomain (Sidebar): Follow-up Center & Customer Activity Logs
    - Subdomain (Sidebar): Proposal Tracker & Commercial Proposal Builder
    - Subdomain (Sidebar): Unit Availability & Floor Plan Matrix
    - Subdomain (Sidebar): Booking Token Advances & Official Receipts

14. DOMAIN: MARKETING MANAGER & DIGITAL MARKETING TL/EXEC
    - Subdomain (Sidebar): Executive Summary & Multi-Channel Ad Budget
    - Subdomain (Sidebar): Campaign Management & Ad Performance (ROAS/CPL)
    - Subdomain (Sidebar): Lead Generation Center & Webhook Lead Ingestion
    - Subdomain (Sidebar): Content Creation & Social Media Calendar
    - Subdomain (Sidebar): SEO Performance & Website Health Auditor

15. DOMAIN: CLIENT & PROPERTY BUYER PORTAL
    - Subdomain (Sidebar): Overview (Unit Construction Milestone Tracker)
    - Subdomain (Sidebar): Construction Stages & Verified Job-Site Photos
    - Subdomain (Sidebar): Invoices & Payments (Demands & Tax Receipts)
    - Subdomain (Sidebar): 3D Blueprints & Architectural Model Viewer
    - Subdomain (Sidebar): Snag & Warranty (5-Year DLP Snag Tickets)

16. DOMAIN: VENDOR / SUPPLIER PORTAL
    - Subdomain (Sidebar): Overview & Active Quotations
    - Subdomain (Sidebar): RFQ Quotations (Bidding Desk)
    - Subdomain (Sidebar): Purchase Orders (PO Acknowledgment & Staging)
    - Subdomain (Sidebar): Delivery Challans & Mill Test Certificate (MTC)
    - Subdomain (Sidebar): Payments & Invoices (3-Way Match & TDS Receipts)

17. DOMAIN: SUPER ADMIN
    - Subdomain (Sidebar): System Overview & Tenant Platform Metrics
    - Subdomain (Sidebar): Multi-Tenant Organization Management
    - Subdomain (Sidebar): Role-Based Access Control (RBAC Permission Matrix)
    - Subdomain (Sidebar): JWT Security & Session Guards
    - Subdomain (Sidebar): Tamper-Proof Database Audit Trail (CDC)

================================================================================
DETAILED WORKFLOW SPECIFICATION: ROLES & SIDEBAR SUBDOMAINS
================================================================================

================================================================================
1. DOMAIN: CHAIRMAN & MANAGING DIRECTOR
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY
--------------------------------------------------------------------------------

CARD 1: TOTAL PROJECTS CARD
• UI Display: "Total Projects: 18" (Status Badges: 12 Active | 4 Delayed | 2 Planning)
• User Action: Click "Total Projects" / "View Details"
• Target Modal: TOTAL_PROJECTS (Project-Wise Detailed Grid)
  - What It Displays:
    * Project Location: e.g. Chennai OMR Express, Chennai Porur Lake, Siruseri IT Corridor, Mount Road Core
    * Typology / Area: Metropolitan High-Rise vs District HQ Commercial Hub
    * Architect Spec: Sridhar & Associates, Studio Morph Architects, L&T Architectural Cell
    * Size & Floors: 35,000 sq.ft to 75,000 sq.ft built-up area; G+3 to G+11 floors
    * Financials: Target Budget (₹ 95.0 Lakhs) vs Actual Expenses (₹ 74.0 Lakhs)
    * Schedule Progress: Physical Progress (78%) vs Planned Progress (80%)
• Secondary Action: Click "Inspect Dossier" on any individual project card
• Target Modal: Complete Project Dossier (ProjectDetailModal.tsx):
  - Tab 1: Project Overview
    * Client Developer Name & Rating (e.g. Brigade Infrastructure, 4.8 / 5.0)
    * Financial Metrics: Target Budget, Actual Cumulative Spend, Cost Variance (CV)
    * Schedule Metrics: Actual Progress (65%) vs Planned Progress (70%), Schedule Variance (SV)
    * Milestone Timeline: Site Handover Date, Baseline Handover Date, Forecast Completion Date
    * Assigned Project Leadership: Assigned Project Manager & Senior Site Engineer
  - Tab 2: Engineering and Workforce Specs
    * Structural Framing System: RCC Framed Structure / Post-Tensioned Flat Slab / Structural Steel Truss
    * Architectural Specification & Good For Construction (GFC) Design Plan Number
    * Physical Dimensions: Total Built-up Area (sq.ft) and Number of Floor Slabs
    * Workforce Deployment: Active Headcount & Gang Allocation (Bar Benders: 45, Carpenters: 60, Helpers: 110)
    * Safety Record: Zero Lost Time Injury (LTI) Days, ESI/PF Safety Passport Verification Ratio
  - Tab 3: AI Risk & Board Directives
    * AI Computer Vision Hazard Warnings: Honeycombing in concrete, PPE missing, perimeter fall risk
    * AI Suggested Budget Adjustments & Monte Carlo estimated finish hours
    * Board Remarks: Direct executive notes and directives recorded to site ledger
    * Active Issues List: Outstanding subcontractor non-compliances, material stockout warnings

HOW THE DATA COMES HERE (DATA PROVENANCE):
1. Target Budget (₹ 95.0 L / ₹ 12.50 Cr Total):
   - Originating Role: Awarded in Client Tender. Project Director initializes project via Project Initializer Form (POST /api/director/projects/create) and sets WBS budget limits via Scope Allocator (POST /api/director/budget/allocate).
   - Database Table: MySQL projects table (columns: budget, target_budget) and project_budgets.
   - Processing & Delivery: ChairmanController.getDashboardStatsUnified(orgId) executes projectRepository.findByOrganizationId(orgId), aggregates totalBudget across all projects, and passes individual targetBudget values to the Next.js frontend state.
2. Actual Cost / Spend (₹ 74.0 L / ₹ 9.50 Cr Total):
   - Originating Role: Subcontractors submit Running Account (RA) bills. Quantity Surveyor certifies the physical Measurement Book (MB) -> Project Manager approves -> Finance disburses payment voucher.
   - Database Table: progress_claims (amount_requested, status="APPROVED") and cost_center_vouchers.
   - Processing & Delivery: ChairmanController queries progressClaimRepository.findByProjectId(p.getId()), summing approved claims to compute actualCost per project and totalExpenses across the enterprise.
3. Project Location, Typology, Architect Spec, Size:
   - Originating Role: Project Director and Lead Structural Architect during project provisioning.
   - Database Table: projects.location, projects.location_type, projects.architect_name, projects.builtup_sqft, projects.floors.
   - Processing & Delivery: Directly queried by Spring Boot and mapped into the project summary card and modal dossier.
4. Engineering & Workforce Specs:
   - Originating Role: Senior Site Engineer uploads Good for Construction (GFC) drawings; Workforce Manager syncs daily turnstile biometric clock-in muster.
   - Database Table: engineering_drawings.structural_frame and biometric_muster.total_present.
   - Processing & Delivery: Aggregated daily into labourCount (15,000 workforce) and displayed in Dossier Tab 2.
5. AI Risk & Board Directives:
   - Originating Role: Python AI microservice (port 8001) processes field photos; Chairman enters directives in Executive Portal.
   - Database Table: project_alerts, ai_hazard_warnings, chairman_tickets, and projects.chairman_remarks.
   - Processing & Delivery: Delivered via REST into Dossier Tab 3.

CARD 2: TOTAL BUDGET CARD
• UI Display: "Total Budget: ₹ 12.50 Cr" (Target Budget across enterprise portfolio)
• User Action: Click "Total Budget" / "View Details"
• Target Modal: Modal TOTAL_BUDGET showing WBS cost centers: Civil Shell (52%), MEP (18%), Finishes (15%), Façade (10%), Contingency (5%).
• How the data comes here:
  - Originating Role: Finance Director & Project Director in Budget & Scope Allocator (POST /api/director/budget/allocate).
  - Database Table: project_budgets and cost_centers.
  - Processing: ChairmanController aggregates SUM(budget) grouped by cost center.

CARD 3: CLAIMS & EXPENSE CARD
• UI Display: "Claims & Expense: ₹ 9.50 Cr" (Certified Contractor Disbursals)
• User Action: Click "Claims & Expense" / "View Details"
• Target Modal: Modal CLAIMS_EXPENSE showing Approved Trade Claims: Concrete (₹ 4.2 Cr), Rebar (₹ 2.8 Cr), MEP (₹ 1.5 Cr), Finishes (₹ 1.0 Cr), and 5% Retention Withheld (₹ 47.5 Lakhs).
• How the data comes here:
  - Originating Role: Subcontractors submit RA bills certified by QS Meenakshi.
  - Database Table: progress_claims, measurement_book_entries, accounts_payable.
  - Processing: Filtered on status = "APPROVED" OR status = "PAID".

CARD 4: WORKFORCE MUSTER CARD
• UI Display: "Active Workforce: 1,240 Staff | 15,000 Site Labor"
• User Action: Click "Staff" / "View Details"
• Target Modal: Modal STAFF showing Headcount by trade gang: Bar Benders (3,800), Shuttering Carpenters (4,200), Masons (2,500), Helpers (4,500), Site Engineers (420).
• How the data comes here:
  - Originating Role: Biometric RFID / Facial Recognition Turnstiles at 10 active site gates.
  - Database Table: biometric_muster, contractor_gang_muster.
  - Processing: Synchronized every 15 minutes by WorkforceManagerService.

CARD 5: HEAVY PLANT & MACHINERY FLEET CARD
• UI Display: "Machinery Operational: 94%" (30 Active / 2 Under Service)
• User Action: Click "Equipment" / "View Details"
• Target Modal: Modal EQUIPMENT showing Tower Cranes (6 units, 100% up), Boom Placer Concrete Pumps (4 units, 100% up), Transit Mixers (14 units, 2 under scheduled service).
• How the data comes here:
  - Originating Role: Store Manager & Site Supervisor equipment shift logs.
  - Database Table: heavy_machinery, equipment_logs.
  - Processing: Calculates operational availability percentage = (Active / Total) * 100.

CARD 6: REVENUE & EBITDA MARGIN MONITOR
• UI Display: "EBITDA Margin: 18.2%" (Target: 18.0% | Revenue: ₹ 24.5 Cr H1)
• User Action: Click "EBITDA Margin" / "View Details"
• Target Modal: Modal EBITDA_DETAILS showing project-wise gross margin contributions, overhead absorption rates, and quarterly cash generation forecasts.
• How the data comes here:
  - Originating Role: Finance Director books certified revenue against direct site cost centers according to Ind AS 115.
  - Database Table: financial_ledgers, cost_center_vouchers, contract_agreements.
  - Processing: Calculates Gross Margin % = ((Certified Revenue - Site Cost) / Certified Revenue) * 100.

CARD 7: STATUS DISTRIBUTION CARD
• UI Display: "Project Health Distribution: 67% On Track | 22% Delayed | 11% Planning"
• User Action: Click "Status Distribution" / "View Details"
• Target Modal: Modal STATUS_DISTRIBUTION showing pie chart breakdown of all projects.
• How the data comes here:
  - Originating Role: Project Manager progress updates and critical path Gantt schedule variances.
  - Database Table: projects.status (Active, Delayed, Critical, Planning).
  - Processing: Categorizes and counts projects per status key in getDashboardStatsUnified.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CAPEX APPROVAL ENGINE
--------------------------------------------------------------------------------
• UI Display: High-value equipment & mobilization requisitions exceeding ₹ 25,00,000.
  - Example: Purchase Requisition for Potain Tower Crane 50m Jib (₹ 68,00,000) for Metro Package 2.
• User Action: Click "Review Capital Justification" -> Click "Approve Capex" or "Reject Capex".
• How the data comes here:
  1. Originating Role: Procurement Manager initiates capital indent -> Project Director endorses with ROI calculation.
  2. Database Table: capex_requests (id, asset_name, amount, roi_months, status, justification).
  3. Trigger & API: POST /api/chairman/capex/approve updates status to APPROVED.
  4. Downstream Effect: Unlocks Purchase Order generation; notifies Finance Director to allocate LC bank facility.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PREDICTIVE DELAY HOTSPOTS
--------------------------------------------------------------------------------
• UI Display: AI predictive critical-path delay alerts across all concurrent projects.
  - Example: Kovai Grand Convention Expo: 14 days delay on podium slab due to rebar supply bottleneck.
• User Action: Click "View Critical Path Bottleneck" -> View affected downstream milestones.
• How the data comes here:
  1. Originating Role: AI schedule variance engine analyzes Daily Site Reports (DSR) vs Baseline CPM Gantt.
  2. Database Table: site_delays, project_schedules, project_alerts.
  3. Processing & Delivery: GET /api/chairman/delay-risks queries delayed projects where actualProgress < plannedProgress.
  4. Downstream Effect: Highlights urgent intervention requirement on Boardroom Command dashboard.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): EXECUTIVE P&L & EBITDA MARGIN MONITOR
--------------------------------------------------------------------------------
• UI Display: Boardroom financial statements detailing revenue recognized under Ind AS 115, direct material costs (cement/steel), trade contractor payments, plant fuel debits, and net EBITDA margin.
• User Action: Click "Run Quarterly P&L Audit" -> Export board-ready audit ledger.
• How the data comes here:
  1. Originating Role: CFO and Commercial Accounts Auditors.
  2. Database Table: financial_ledgers, cost_center_vouchers, accounts_payable.
  3. Trigger & API: GET /api/chairman/ebitda.
  4. Downstream Effect: Guarantees corporate profitability limits and flags any project with margin < 15%.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): URGENT STRATEGIC INTERVENTIONS
--------------------------------------------------------------------------------
• UI Display: Direct executive directive dispatch console allowing Chairman to enforce site actions.
• User Action: Click "Issue Strategic Directive" -> Select Site -> Type instruction ("Mandate emergency secondary rebar supply from Tata Tiscon; mobilize 20 extra bar benders") -> Click "Dispatch Board Directive".
• How the data comes here:
  1. Originating Role: Chairman direct boardroom input.
  2. Database Table: executive_directives, chairman_tickets, board_approvals.
  3. Trigger & API: POST /api/chairman/directives.
  4. Downstream Effect: Dispatches immediate high-priority alert to Project Director and Project Manager portals.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CONSOLIDATED MILESTONE TRACKER
--------------------------------------------------------------------------------
• UI Display: Master RERA compliance milestone registry showing Foundation, Podium, Typical Slabs, Finishing, and Occupancy Certificate (OC) statuses with escrow release readiness.
• User Action: Click "Audit Milestone Escrow Compliance".
• How the data comes here:
  1. Originating Role: Senior Site Engineer pour cards and Project Manager certified completion.
  2. Database Table: milestones, rera_compliance_records.
  3. Trigger & API: GET /api/chairman/milestones/org/{orgId}.
  4. Downstream Effect: Authorizes bank escrow 70% realization transfers into working capital accounts.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): INVESTMENT & SAFETY CENTER
--------------------------------------------------------------------------------
• UI Display: Real-time safety passport statistics (100% compliance, zero fatal incidents), customer satisfaction rating (4.8 / 5.0), and active board approvals desk.
• User Action: Click "Review Board Approvals" -> One-click approve pending JV partner resolutions.
• How the data comes here:
  1. Originating Role: Safety Officer incident registers, Client review submissions, and Company Secretary.
  2. Database Table: board_approvals, client_tickets, safety_metrics.
  3. Trigger & API: GET /api/chairman/approvals/org/{orgId} and POST /api/chairman/approvals/{id}/action.

================================================================================
2. DOMAIN: PROJECT DIRECTOR & BUSINESS DIRECTOR
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PORTFOLIO OVERVIEW & MULTI-SITE REGISTER
--------------------------------------------------------------------------------
• UI Display: Multi-project map & grid tracking active sites, total committed valuation (₹ 58.1 Cr), physical progress curves, and multi-site resource loading.
• User Action: Click any site badge to view Project Valuation Audit and Incurred Cost vs Target Budget.
• How the data comes here:
  1. Originating Role: Project Director from Master Contract register.
  2. Database Table: projects, project_metadata, municipal_approvals.
  3. Trigger & API: GET /api/director/projects/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROJECT INITIALIZER FORM (CREATE PROJECT)
--------------------------------------------------------------------------------
• UI Display: Commissioning form with fields: Project Name, Client Developer, GPS Coordinates, RERA Registration Number, Municipal Sanction ID, Contract Sum, Target Handover.
• User Action: Fill form and click "Initialize Project & Commission WBS".
• How the data comes here:
  1. Originating Role: Project Director from contract Award Letter / LOI.
  2. Database Table: projects, project_metadata, rera_compliance_records.
  3. Trigger & API: POST /api/director/projects/create.
  4. Downstream Effect: Provisions workspace for Project Manager, Quantity Surveyor, and Site Engineers.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BUDGET & SCOPE ALLOCATOR (WBS COST CENTERS)
--------------------------------------------------------------------------------
• UI Display: WBS cost center distribution matrix: Civil Shell (₹ 30.2 Cr), MEP (₹ 10.5 Cr), Finishes (₹ 8.7 Cr), External Infrastructure (₹ 5.2 Cr), Escalation Contingency (₹ 3.5 Cr).
• User Action: Click "Freeze WBS Cost Allocations".
• How the data comes here:
  1. Originating Role: Project Director & CFO.
  2. Database Table: cost_centers, project_budgets.
  3. Trigger & API: POST /api/director/budget/allocate.
  4. Downstream Effect: Enforces budget limit caps when Quantity Surveyor drafts the BOQ.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BASELINE GANTT SCHEDULER (CPM TIMELINE)
--------------------------------------------------------------------------------
• UI Display: Interactive CPM/PERT Gantt chart showing critical path milestones: Foundation, Plinth, Podium, Typical Slabs 1-10, MEP Risers, Finishes, Commissioning, Handover.
• User Action: Drag timeline dependencies and click "Freeze Contract Baseline".
• How the data comes here:
  1. Originating Role: Planning Engineer & Project Director.
  2. Database Table: project_tasks, task_dependencies, baseline_schedules.
  3. Trigger & API: PUT /api/director/schedules/baseline.
  4. Downstream Effect: Establishes contractual freeze date against which Project Manager schedule variance is tracked.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): TENDER INITIALIZER & BIDDING DESK
--------------------------------------------------------------------------------
• UI Display: Tender estimation desk, Earnest Money Deposit (EMD) bank guarantees, and technical compliance qualification packages.
• User Action: Click "Publish Tender Bid Package".
• How the data comes here:
  1. Originating Role: Contracts & Tenders Department.
  2. Database Table: tenders, tender_bids, emd_guarantees.
  3. Trigger & API: POST /api/director/tenders/publish.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MULTI-PROJECT COST BENCHMARKS
--------------------------------------------------------------------------------
• UI Display: Comparative analytics across active sites: Cost per sq.ft (₹ 2,450/sq.ft vs ₹ 2,680/sq.ft) and steel consumption ratio (4.2 kg/sq.ft).
• User Action: Compare Metro Package 2 vs Commercial Pinnacle.
• How the data comes here:
  1. Originating Role: Aggregated from BOQ item rates and physical material consumption.
  2. Database Table: project_costs, boq_master_rates.
  3. Trigger & API: GET /api/director/cost-comparison.

================================================================================
3. DOMAIN: PROJECT MANAGER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY DOSSIER
--------------------------------------------------------------------------------
• UI Display: 6 Dynamic KPI Cards:
  * Project Value: ₹ 58.10 Cr
  * Certified Progress: 62%
  * Budget Used: 56%
  * Profit Margin: 18%
  * Pending Approvals: 0
  * Delay Risk: Low
• User Action: Click "Click to view detailed view with dynamic with mysql by organization with project wise".
• Target Modal: Project Command Dossier Modal.
• How the data comes here:
  1. Originating Role: Aggregated in real time from all site sub-modules.
  2. Database Table: projects, pm_command_tasks, progress_claims.
  3. Trigger & API: GET /api/project-manager/summary/org/{orgId}?projectName={name}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROJECT COMMAND CENTER (INTERACTIVE TASK LEDGER)
--------------------------------------------------------------------------------
• UI Display: Live Site Requisition and Verification Ledger:
  * Task 1: "Verify earthwork measurements" (Assigned to: Meenakshi - QS) | Status: Completed
  * Task 2: "Approve steel purchase requisition (42 MT Fe550D TMT Rebar Authorized)" (Assigned to: Venkatesh - Procurement) | Status: Completed
  * Task 3: "Review QC concrete cube tests (M35 Grade 28-day break tests: 38.4 MPa - Passed)" (Assigned to: Karthick - Senior Eng) | Status: Completed
  * Task 4: "Process subcontractor billing claims (Claim #SC-104 Reconciled & Released)" (Assigned to: Ramesh - Finance) | Status: Completed
• User Action 1: Click any task badge to cycle status (PENDING -> IN_PROGRESS -> REVIEW -> COMPLETED).
• User Action 2: Click "Proceed All Tasks" button for batch sign-off during site coordination meetings.
• How the data comes here:
  1. Originating Role: Dispatched from respective site engineering personas.
  2. Database Table: pm_command_tasks (id, title, assignee, role, status, organization_id).
  3. Trigger & API: PUT /api/project-manager/tasks/{taskId}/cycle or POST /api/project-manager/tasks/proceed-all.
  4. Downstream Effect: Updates task ledger, writes immutable audit record to audit_logs, and unlocks downstream payment releases in Finance & Accounts.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BUDGET MONITORING (BUDGET BURN MTD AREA CHART)
--------------------------------------------------------------------------------
• UI Display: Area chart showing Month 1 to Month 4 spend curves (₹ 0 to ₹ 10.0 Cr scale), plotting Planned Budget vs Actual Spend.
• User Action: Hover on data points to view Cost Variance (CV) and Schedule Variance (SV).
• How the data comes here:
  1. Originating Role: Monthly approved contractor progress claims and store material consumption.
  2. Database Table: budget_burn_monthly, cost_center_vouchers.
  3. Trigger & API: GET /api/project-manager/budget-burn/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SUBCONTRACTOR MANAGEMENT (PROGRESS RATINGS)
--------------------------------------------------------------------------------
• UI Display: Trade Contractor Performance Ledger:
  * Concrete Specialist: Completion 100% | Status: Completed
  * MEP Contractor (Voltech): Completion 92% | Status: On Track
  * Interior Finisher: Completion 88% | Status: On Track
• User Action: Click any subcontractor row to view certified MB records and quality pass rates.
• How the data comes here:
  1. Originating Role: Subcontractor trade contracts and QS certified progress.
  2. Database Table: subcontractors, trade_contracts.
  3. Trigger & API: GET /api/project-manager/subcontractors/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROGRESS MONITORING & PROGRESS CLAIM BUILDER
--------------------------------------------------------------------------------
• UI Display: Monthly Client Running Account (RA) Bill generator matching certified work against contractual BOQ milestones.
• User Action: Click "Generate Client RA Bill #06" -> Submits invoice to Client for payment.
• How the data comes here:
  1. Originating Role: Quantity Surveyor certified measurements and Project Manager sign-off.
  2. Database Table: client_ra_bills, certified_measurements.
  3. Trigger & API: POST /api/project-manager/claims/generate.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): APPROVAL CENTER
--------------------------------------------------------------------------------
• UI Display: Multi-role approval inbox aggregating pending steel POs, earthwork MBs, concrete cube test results, and staff leave requests.
• User Action: One-click "Approve All Verified Items".
• How the data comes here:
  1. Originating Role: Procurement, QS, QA/QC, and HR departments.
  2. Database Table: approval_requests, pm_command_tasks.
  3. Trigger & API: POST /api/project-manager/approvals/batch-approve.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): DOCUMENT CONTROL & GFC BLUEPRINT VAULT
--------------------------------------------------------------------------------
• UI Display: Vault holding Good For Construction (GFC) drawings, Revision control logs (Rev 0, Rev 1, Rev 2), structural calculations, and RERA approval certificates.
• User Action: Review and mark drawing as "Released for Execution".
• How the data comes here:
  1. Originating Role: Senior Site Engineer & Consulting Architects.
  2. Database Table: engineering_drawings, drawing_revisions.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BOQ TRACKING & CHANGE ORDERS
--------------------------------------------------------------------------------
• UI Display: Variation order ledger tracking scope additions, client architect changes, rate escalations under CPWD Clause 10CC, and extra item justifications.
• User Action: Click "Approve Variation Order VO-04".
• How the data comes here:
  1. Originating Role: Quantity Surveyor & Client Resident Engineer.
  2. Database Table: variation_orders, boq_items.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): RISK CENTER & CRITICAL PATH DELAYS
--------------------------------------------------------------------------------
• UI Display: AI risk matrix detecting cement/steel lead-time hazards, subcontractor gang shortages, and monsoon delay exposure.
• User Action: Click "Generate Recovery Catch-Up Schedule".
• How the data comes here:
  1. Originating Role: AI prediction microservice (port 8001).
  2. Database Table: project_alerts, site_delays.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LEAVE REQUESTS & HANDOVER APPROVALS
--------------------------------------------------------------------------------
• UI Display: Site staff leave applications requiring mandatory physical site handover assignment before sign-off.
• User Action: Review site handover note -> Click "Approve Leave".
• How the data comes here:
  1. Originating Role: Site Engineers and Field Supervisors.
  2. Database Table: leave_applications, handover_assignments.

================================================================================
4. DOMAIN: QUANTITY SURVEYOR (QS)
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): COST CONTROL CENTER (BOQ GENERATOR)
--------------------------------------------------------------------------------
• UI Display: Hierarchical BOQ items categorized by Substructure, Superstructure, Masonry, and Finishes with standard CPWD/DSR specifications.
• User Action: Click "Export BOQ to Excel" or "Update Unit Rate".
• How the data comes here:
  1. Originating Role: Quantity Surveyor takeoff quantities from structural drawings.
  2. Database Table: boq_items (item_code, description, unit, quantity, rate, amount).
  3. Trigger & API: GET /api/quantity-surveyor/dashboard/org/{orgId}.
  4. Downstream Effect: Establishes consumption caps for Procurement Manager material requisitions.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): EARTHWORK & EXCAVATION MEASUREMENTS
--------------------------------------------------------------------------------
• UI Display: Cut-and-fill volume calculator comparing initial site grid levels vs formation levels using Simpson's rule.
• User Action: Click "Calculate Cut & Fill Volume" -> Generates net excavation volume (e.g. 14,250 cum).
• How the data comes here:
  1. Originating Role: Total Station topographical survey levels.
  2. Database Table: earthwork_measurements, survey_grids.
  3. Trigger & API: POST /api/quantity-surveyor/measurements/earthwork.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MATERIAL RATE ANALYSIS MASTER
--------------------------------------------------------------------------------
• UI Display: Composite unit rate derivations (e.g. M25 Grade RMC: Cement 340kg, Sand 680kg, Aggregate 1150kg, Admixture 2.5L, Labor, Shuttering, Overhead 10%, Profit 10% = ₹ 5,450 / cum).
• User Action: Click "Save Analyzed Rate Master".
• How the data comes here:
  1. Originating Role: Quantity Surveyor market price benchmarks.
  2. Database Table: material_rates, labour_rates.
  3. Trigger & API: POST /api/quantity-surveyor/rates/analyze.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SUBCONTRACTOR MEASUREMENT BOOK (MB) CERTIFICATION
--------------------------------------------------------------------------------
• UI Display: Digital Measurement Book (L x B x D) entry ledger (e.g. MB Entry #104: 4th Floor Slab Concrete pour - 320 cum certified; Shuttering - 1,450 sqm certified).
• User Action: Compare physical tape measurements against structural GFC drawings -> Click "Certify MB Entry".
• How the data comes here:
  1. Originating Role: Subcontractor submits raw measurements from site work.
  2. Database Table: measurement_book_entries (id, subcontractor_id, length, breadth, depth, certified_qty).
  3. Trigger & API: POST /api/subcontractor/claims/measurements.
  4. Downstream Effect: Mandatory certified attachment enabling Project Manager to approve contractor claims.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): RETENTION BALANCE ACCOUNTING
--------------------------------------------------------------------------------
• UI Display: Ledger tracking 5% retention money deducted from each trade bill, scheduled for release after Defect Liability Period (DLP) of 12 or 24 months.
• User Action: Review maturing retention releases.
• How the data comes here:
  1. Originating Role: Finance & Accounts running ledger.
  2. Database Table: retention_accounts, dlp_release_schedules.
  3. Trigger & API: GET /api/finance/retention-balances.

================================================================================
5. DOMAIN: PROCUREMENT MANAGER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): INVENTORY OVERVIEW & SAFETY THRESHOLDS
--------------------------------------------------------------------------------
• UI Display: High-level materials dashboard tracking cement, steel, sand stock, daily consumption rates, and buffer safety days remaining.
• User Action: Click "View Low Stock Warnings".
• How the data comes here:
  1. Originating Role: Store Manager physical stock receipts minus daily consumption.
  2. Database Table: stock_ledger, material_master, reorder_alerts.
  3. Trigger & API: GET /api/procurement-manager/dashboard/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): STOCK LEDGER & REORDER POINT ALERTS
--------------------------------------------------------------------------------
• UI Display: Material ledger with automatic alerts when stock breaches reorder thresholds:
  * Cement Bags: 2,850 bags (Threshold: 1,000 bags) | Status: Healthy
  * Fe550D TMT Rebar: 18.2 MT (Threshold: 20.0 MT) | Status: Reorder Alert Triggered
• User Action: Click "Generate Auto-Requisition for 42 MT Steel".
• How the data comes here:
  1. Originating Role: Store Manager physical stock ledger.
  2. Database Table: stock_ledger, reorder_alerts.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PURCHASE REQUISITIONS (SITE INDENTS VS BOQ)
--------------------------------------------------------------------------------
• UI Display: Requisitions raised by site engineers, cross-checked against remaining BOQ limit ceilings.
• User Action: Click "Authorize Requisition for RFQ Bidding".
• How the data comes here:
  1. Originating Role: Site Supervisor indent submission.
  2. Database Table: material_indents, indent_items, boq_items.
  3. Trigger & API: POST /api/procurement/indents/create.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): RFQ CONTROL CENTER (VENDOR BIDDING DESK)
--------------------------------------------------------------------------------
• UI Display: Floating RFQs to empaneled vendors, comparative bid evaluation matrix showing vendor base rate, freight, transit insurance, and delivery lead time.
• User Action: Select lowest evaluated commercial bidder (L1) -> Click "Award Quotation".
• How the data comes here:
  1. Originating Role: Vendors submitting digital bids via Vendor Portal.
  2. Database Table: rfq_requests, vendor_bids.
  3. Trigger & API: GET /api/procurement/rfq/compare.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PURCHASE ORDERS ENGINE (PO GENERATION)
--------------------------------------------------------------------------------
• UI Display: Purchase Order Builder with line items: Material Name, Grade/Spec (Fe550D TMT Rebar 16mm/20mm), Quantity (42 MT), Vendor Rate (₹ 58,500/MT), Subtotal (₹ 24,57,000), GST 18% (₹ 4,42,260), Total Value (₹ 28,99,260), Payment Terms (30 Days Credit), Delivery Site Address.
• User Action: Click "Authorize & Issue PO" -> Generates digital PDF PO with unique serial #PO-2026-0042.
• How the data comes here:
  1. Originating Role: Procurement Manager from awarded quotation.
  2. Database Table: purchase_orders, po_line_items.
  3. Trigger & API: POST /api/procurement-manager/po/create.
  4. Downstream Effect: Dispatches PO notification to Vendor Portal and alerts Store Manager of scheduled shipment.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): VENDOR MANAGEMENT & RATING SCORECARDS
--------------------------------------------------------------------------------
• UI Display: Vendor performance scorecard tracking On-Time Delivery %, Lab Rejection Rate, and Price Competitiveness.
• User Action: Review supplier empanelment tier.
• How the data comes here:
  1. Originating Role: Historical GRN delivery logs and QA/QC lab testing results.
  2. Database Table: vendor_ratings, price_benchmarks.
  3. Trigger & API: GET /api/procurement/vendor-ratings.

================================================================================
6. DOMAIN: STORE MANAGER & WEIGHBRIDGE
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): OVERVIEW & BIN CARD INVENTORY
--------------------------------------------------------------------------------
• UI Display: Storage yard layout showing warehouse bins, cement godown pallet stacks, steel stockyard bays, and aggregate stockpiles.
• User Action: Click "Audit Storage Bin Bay-04".
• How the data comes here:
  1. Originating Role: Store keeper physical bin audits.
  2. Database Table: stock_ledger, storage_bins.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): GOODS RECEIPT (GRN) & WEIGHBRIDGE GATE ENTRIES
--------------------------------------------------------------------------------
• UI Display: Inbound Delivery Gate Entry Form:
  * Trailer Vehicle No (TN-04-AX-5892), Delivery Challan No, Gross Weight (58,420 kg), Tare Weight (16,420 kg), Net Weight Received (42,000 kg / 42.0 MT).
  * Checkbox: "Mill Test Certificate (MTC) Heat #TH-9482 verified and attached".
• User Action: Click "Accept Shipment & Generate GRN-2026-0189".
• How the data comes here:
  1. Originating Role: Weighbridge operator and Store Manager inspect physical rebar bundle tags.
  2. Database Table: grn_receipts, delivery_challans, stock_ledger.
  3. Trigger & API: POST /api/store-manager/grn/receive.
  4. Downstream Effect: Automatically increments digital stock by +42.0 MT and transmits GRN to Finance & Accounts for 3-way matching.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): INVENTORY BINS TRACKING (CEMENT, STEEL, AGGREGATES)
--------------------------------------------------------------------------------
• UI Display: Detailed bin register showing FIFO (First-In, First-Out) batch numbers for cement bags to prevent setting in monsoon humidity.
• User Action: Click "Issue Material Docket to Site Supervisor".
• How the data comes here:
  1. Originating Role: Store keeper issuing physical materials to site gangs.
  2. Database Table: store_issue_dockets, stock_ledger.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): INTER-SITE TRANSFER NOTES (STN)
--------------------------------------------------------------------------------
• UI Display: Material transfers between concurrent sites (e.g. transfer 10 MT surplus rebar from Metro Package 2 to Commercial Pinnacle).
• User Action: Click "Authorize Inter-Site Transfer Note".
• How the data comes here:
  1. Originating Role: Store Manager and Project Manager transfer request.
  2. Database Table: site_transfer_notes, stock_ledger.

================================================================================
7. DOMAIN: SITE SUPERVISOR & CONSTRUCTION MANAGER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): DAILY LOGS & DAILY SITE REPORTS (DSR)
--------------------------------------------------------------------------------
• UI Display: Comprehensive shift submission screen:
  * Shift: Day Shift (08:00 - 18:00) | Weather: Clear, 32°C
  * Concrete Poured: 320 cum (4th Floor Slab Typical)
  * Shuttering Stripped: 450 sqm (3rd Floor Columns)
  * Rebar Tied: 28.5 MT (Tower A Beam Grids)
  * Major Obstacles: 1 hour power dip (switched to standby 500kVA DG)
• User Action: Click "Submit Daily Site Report".
• How the data comes here:
  1. Originating Role: Site Supervisor inputs physical site shift measurements.
  2. Database Table: daily_site_reports, shift_logs.
  3. Trigger & API: POST /api/site/daily-reports.
  4. Downstream Effect: Feeds real-time progress to Project Manager Command Center and updates client milestone tracking.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LIVE FIELD PHOTO TELEMETRY
--------------------------------------------------------------------------------
• UI Display: Camera upload screen capturing date-stamped, geo-tagged photos of footing excavations, reinforcement tying, and MEP risers.
• User Action: Click "Upload Field Telemetry".
• How the data comes here:
  1. Originating Role: Site Supervisor on mobile site device.
  2. Database Table: site_photos, photo_metadata.
  3. Trigger & API: POST /api/site/photos/upload.
  4. Downstream Effect: Pushes images to AI computer vision audit and client transparency portal.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): AI COMPUTER VISION SAFETY & QUALITY AUDITS
--------------------------------------------------------------------------------
• UI Display: Image processing dashboard showing safety & quality bounding boxes:
  * Detected: 14 Workers wearing Hard Hats & High-Vis Vests (Passed)
  * Flagged: 1 Worker near perimeter edge without Safety Harness (Alert Generated)
• User Action: Click "Issue Safety Correction Notice".
• How the data comes here:
  1. Originating Role: Python OpenCV / YOLOv8 inference service on port 8001.
  2. Database Table: site_photos, safety_violations, ai_audit_logs.
  3. Trigger & API: POST /api/ai/vision-audit.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PRODUCTIVITY INDEX (CPWD OUTPUT BENCHMARKS)
--------------------------------------------------------------------------------
• UI Display: Real-time benchmarking of gang outputs against CPWD constants:
  * Shuttering Erection: 1.8 sqm / carpenter-hour (CPWD Benchmark: 1.6 sqm - +12.5% productivity).
• User Action: Review weekly trade productivity index.
• How the data comes here:
  1. Originating Role: Quantity Surveyor verified quantities divided by Biometric gang hours.
  2. Database Table: labor_productivity, cpwd_benchmarks.
  3. Trigger & API: GET /api/workforce/productivity.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): HEAVY EQUIPMENT & MACHINERY RUNNING LOGS
--------------------------------------------------------------------------------
• UI Display: Equipment running log: Tower Crane #01 (8.5 hrs run, 42 lifts), Concrete Pump #02 (320 cum pumped), Diesel Generator (45 liters consumed).
• User Action: Click "Log Machinery Telemetry".
• How the data comes here:
  1. Originating Role: Plant operator running hour log.
  2. Database Table: heavy_machinery, equipment_logs, fuel_ledgers.
  3. Trigger & API: POST /api/site/machinery/log.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): DAILY SITE DIARY SUBMISSIONS
--------------------------------------------------------------------------------
• UI Display: Official Resident Engineer journal documenting verbal client architect instructions, joint inspection notes, and official visitors.
• User Action: Click "Sign & Archive Site Diary".
• How the data comes here:
  1. Originating Role: Construction Manager & Resident Engineer.
  2. Database Table: site_diaries, engineer_instructions.
  3. Trigger & API: POST /api/site/diary/submit.

================================================================================
8. DOMAIN: SENIOR SITE ENGINEER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BLUEPRINT CATALOG & 2D/3D CAD DRAWING VAULT
--------------------------------------------------------------------------------
• UI Display: Central engineering vault holding Good For Construction (GFC) structural drawings, bar bending schedules (BBS), and MEP coordination models.
• User Action: Click "Download GFC Structural Slab Rev-2".
• How the data comes here:
  1. Originating Role: Structural Design Consultant uploads CAD files.
  2. Database Table: engineering_drawings, drawing_revisions.
  3. Trigger & API: GET /api/senior-site-engineer/drawings/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): QUALITY CONTROL & CONCRETE POUR CARDS (SLUMP TESTS)
--------------------------------------------------------------------------------
• UI Display: Transit Mixer discharge testing screen:
  * Pour Location: Tower B - 6th Floor Slab Pour #04
  * RMC Batching Ticket #RMC-9842 | Mix Grade: M35 Grade Pumpable
  * Measured Slump: 135 mm (Specified Limit: 120 - 150 mm) | Status: Passed
  * Water-Cement Ratio: 0.42 | Admixture Dosage: 2.2 L/cum
• User Action: Click "Sign & Release Pour Card for Discharge".
• How the data comes here:
  1. Originating Role: Senior Site Engineer tests concrete sample directly from transit mixer chute.
  2. Database Table: slump_tests, concrete_pour_cards.
  3. Trigger & API: POST /api/senior-site-engineer/slump-tests.
  4. Downstream Effect: Authorizes concrete pump discharge; notifies QA/QC Engineer to cast 150x150x150mm test cubes.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BIM COORDINATION & CLASH DETECTION
--------------------------------------------------------------------------------
• UI Display: Navisworks / BIM clash detection viewer showing physical collisions between structural framing (beams/columns) and HVAC ducting or drainage pipes.
• User Action: Click "Export Clash Resolution RFI".
• How the data comes here:
  1. Originating Role: BIM MEP Coordinator.
  2. Database Table: bim_clashes, rfi_records.
  3. Trigger & API: POST /api/bim/clash-run.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CUBE TESTING LOGS (COMPRESSION BREAKS)
--------------------------------------------------------------------------------
• UI Display: Concrete test cube break log matching batching ticket numbers with 7-day and 28-day break tests.
• User Action: Review 28-day break strength results (38.4 MPa).
• How the data comes here:
  1. Originating Role: Senior Site Engineer and QA/QC lab technician.
  2. Database Table: concrete_cube_tests.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): NCR RECORDS (FIELD NON-CONFORMITIES)
--------------------------------------------------------------------------------
• UI Display: Non-Conformity register showing open field defect notices, corrective action instructions, and closure sign-offs.
• User Action: Click "Review NCR Rectification Plan".
• How the data comes here:
  1. Originating Role: QA/QC Engineer inspection findings.
  2. Database Table: ncr_records, corrective_actions.

================================================================================
9. DOMAIN: QA/QC ENGINEER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): OVERVIEW & INSPECTION CHECKLISTS (IS 456)
--------------------------------------------------------------------------------
• UI Display: IS 456 compliance checklists covering Pre-Pour Shuttering inspection, Cover Block placement (minimum 25mm for beams, 50mm for footings), and Post-Pour Curing duration (minimum 14 days ponding).
• User Action: Click "Sign Quality Checklist".
• How the data comes here:
  1. Originating Role: QA/QC Engineer and Client Inspection Consultant.
  2. Database Table: inspection_checklists, pour_cards.
  3. Trigger & API: POST /api/qa-qc-engineer/checklists/signoff.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LAB TESTING & CONCRETE CUBE REGISTER (38.4 MPA BREAKS)
--------------------------------------------------------------------------------
• UI Display: Concrete test cube break log:
  * Sample ID: CUBE-2026-M35-084
  * 7-Day Break Strength: 24.8 MPa (Target: > 23.0 MPa - 67% of 28-day) | Status: Passed
  * 28-Day Break Strength: 38.4 MPa (Specified Grade: M35 = 35.0 MPa) | Status: Passed (+9.7% overstrength)
  * Testing Lab: NABL-Accredited Civil Testing Laboratory Cert #NABL-CT-2026-489
• User Action: Click "Record Certified Test Result".
• How the data comes here:
  1. Originating Role: QA/QC Engineer breaks concrete cubes in calibrated compression testing machine (CTM).
  2. Database Table: concrete_cube_tests (id, grade, break_days, strength_mpa, result).
  3. Trigger & API: POST /api/qa-qc-engineer/cube-tests.
  4. Downstream Effect: Closes inspection checklist; updates Task #3 on Project Manager ledger as "Passed".

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): NCR CENTER (DEFECT ISSUANCE, RECTIFICATION & SIGNOFF)
--------------------------------------------------------------------------------
• UI Display: NCR logging and rectification desk:
  * Example: NCR #NCR-2026-018: Honeycombing observed on Column C14 (Grid D-4) due to inadequate needle vibrator compaction.
  * Mandatory Rectification: Chip loose aggregate, apply bonding agent (Nitobond EP), patch with high-strength non-shrink micro-concrete (Rendroc RG).
• User Action: Inspect site repair -> Click "Verify Rectification & Sign-off NCR Closure".
• How the data comes here:
  1. Originating Role: QA/QC Engineer during post-pour stripping inspection.
  2. Database Table: ncr_records, corrective_actions.
  3. Trigger & API: PUT /api/qa-qc-engineer/ncr/{id}/close.
  4. Downstream Effect: Automatically removes payment hold on the subcontractor's monthly progress bill.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SAFETY AUDITS & COMPLIANCE PASSPORT VERIFICATION
--------------------------------------------------------------------------------
• UI Display: Safety audit inspection register checking site perimeter scaffolding, safety netting, earthing of temporary electrical panels, and fire extinguisher stations.
• User Action: Click "Log Safety Audit Walkthrough".
• How the data comes here:
  1. Originating Role: Site Safety Officer & QA/QC Engineer.
  2. Database Table: safety_audits, safety_violations.

================================================================================
10. DOMAIN: SUBCONTRACTOR PORTAL
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MY CONTRACTS & TRADE PACKAGES
--------------------------------------------------------------------------------
• UI Display: Trade contract workspace showing scope of work, unit rates, total awarded contract value, and cumulative billing percentage.
• User Action: Review trade contract agreement #SC-CONC-02.
• How the data comes here:
  1. Originating Role: Project Manager & Contracts Department.
  2. Database Table: trade_contracts, subcontractors.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CREW ATTENDANCE & GANG HEADCOUNT
--------------------------------------------------------------------------------
• UI Display: Daily biometric labor turnout of subcontractor gangs verified at turnstiles.
• User Action: Compare turnout vs deployed roster.
• How the data comes here:
  1. Originating Role: Biometric RFID turnstile punches.
  2. Database Table: contractor_gang_muster.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MEASUREMENT BOOK (MB) SUBMISSIONS
--------------------------------------------------------------------------------
• UI Display: Subcontractor digital Measurement Book draft form:
  * Enter Length x Breadth x Depth measurements for executed blockwork or concrete work.
• User Action: Click "Submit Measurements for QS Certification".
• How the data comes here:
  1. Originating Role: Subcontractor Site Supervisor.
  2. Database Table: measurement_book_entries.
  3. Trigger & API: POST /api/subcontractor/claims/measurements.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROGRESS CLAIMS (RUNNING ACCOUNT RA BILLS)
--------------------------------------------------------------------------------
• UI Display: Running Account (RA) Claim Submission Form:
  * Contract Agreement: Trade Package #SC-CONC-02 (Voltech MEP / Concrete Specialist)
  * Gross Work Executed MTD: ₹ 45,00,000 (Certified MB Entry #104 attached)
  * Less 5% Retention Deduction: - ₹ 2,25,000 (Held until Defect Liability Period)
  * Less Plant Diesel / Steel Debits: - ₹ 75,000
  * Net Amount Claimed: ₹ 42,00,000
• User Action: Click "Submit Progress Claim #SC-104 for Certification".
• How the data comes here:
  1. Originating Role: Subcontractor Billing Engineer.
  2. Database Table: subcontractor_claims, claim_items.
  3. Trigger & API: POST /api/subcontractor/claims/submit.
  4. Downstream Effect: Routes claim to QS Meenakshi and Project Manager for approval.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): RETENTION MONEY LEDGER & MATURING RELEASES
--------------------------------------------------------------------------------
• UI Display: Retention ledger showing accumulated 5% retention deductions across past RA bills and scheduled release dates post-DLP.
• User Action: Check release maturity timeline.
• How the data comes here:
  1. Originating Role: Finance & Accounts ledger.
  2. Database Table: retention_accounts.

================================================================================
11. DOMAIN: FINANCE & ACCOUNTS / FINANCE DIRECTOR
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): FINANCE LEDGER & GENERAL ACCOUNTING
--------------------------------------------------------------------------------
• UI Display: Chart of accounts, daily journal vouchers, debit/credit entries, and real-time trial balance.
• User Action: Post general ledger journal entry.
• How the data comes here:
  1. Originating Role: Finance Officer.
  2. Database Table: financial_ledgers, chart_of_accounts.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): ACCOUNTS PAYABLES & 3-WAY MATCHING (PO VS GRN VS INVOICE)
--------------------------------------------------------------------------------
• UI Display: Automated 3-way match audit reconciliation desk:
  * Document 1: Purchase Order #PO-2026-0042 (42 MT Fe550D TMT Rebar @ ₹ 58,500/MT = ₹ 24,57,000 + GST)
  * Document 2: Weighbridge GRN #GRN-2026-0189 (42.0 MT physically received and verified)
  * Document 3: Vendor Tax Invoice #INV-TAT-9482 (42 MT billed @ ₹ 58,500/MT + 18% GST = ₹ 28,99,260)
  * Statutory TDS Deduction: Section 194C (2% on basic ₹ 24,57,000) = - ₹ 49,140
  * Net Payable Amount: ₹ 28,50,120
• User Action: Click "Authorize Payment Voucher & Schedule RTGS Disbursal".
• How the data comes here:
  1. Originating Role: Accounts Payable Officer matches ERP digital records.
  2. Database Table: accounts_payable, payment_vouchers, tax_deductions.
  3. Trigger & API: POST /api/finance-accounts/vouchers/disburse.
  4. Downstream Effect: Dispatches bank payment instruction and generates TDS withholding certificate for Vendor.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PAYOUT APPROVALS & DISBURSALS (NEFT/RTGS & TDS)
--------------------------------------------------------------------------------
• UI Display: Payment gateway batch file generator for corporate internet banking (HDFC / ICICI / SBI Corporate RTGS).
• User Action: Click "Export Encrypted RTGS Disbursal Batch".
• How the data comes here:
  1. Originating Role: Treasury Manager.
  2. Database Table: payment_vouchers, bank_schedules.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROJECT COST CENTER ACCOUNTING (WBS BUDGET VS ACTUAL)
--------------------------------------------------------------------------------
• UI Display: Real-time cost booking against project WBS cost centers: PRJ-001-CIVIL, PRJ-001-STEEL, PRJ-001-MEP, tracking committed cost vs actual expenditure.
• User Action: Review cost variance per cost center code.
• How the data comes here:
  1. Originating Role: Finance Manager.
  2. Database Table: cost_center_vouchers.
  3. Trigger & API: POST /api/finance/vouchers/cost-center.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): TAX & STATUTORY COMPLIANCE (TDS 194C/J, GSTR-2B)
--------------------------------------------------------------------------------
• UI Display: Monthly statutory compliance desk calculating TDS under Section 194C (Contractors 2%), Section 194J (Consultants 10%), and GSTR-2B Input Tax Credit (ITC) reconciliation.
• User Action: Click "Generate GSTR-2B ITC Match Report".
• How the data comes here:
  1. Originating Role: Corporate Tax Accountant.
  2. Database Table: tax_deductions, gstr_reconciliations.
  3. Trigger & API: GET /api/finance/tax/tds-gst-summary.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CASH FLOW FORECAST (AI 90-DAY LIQUIDITY RUN)
--------------------------------------------------------------------------------
• UI Display: Rolling 90-day cashflow forecast plotting committed weekly disbursements (subcontractor bills, steel deliveries, labor wages) against expected client milestone receipts.
• User Action: Run working capital liquidity stress test.
• How the data comes here:
  1. Originating Role: Finance Director & Treasury Manager.
  2. Database Table: cashflow_forecasts, working_capital_runs.
  3. Trigger & API: GET /api/finance/cashflow/forecast.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MULTI-BANK FACILITY & BANK GUARANTEES (BGS, LCS)
--------------------------------------------------------------------------------
• UI Display: Bank facility monitor tracking Performance Bank Guarantees (BGs), Mobilization Advance BGs, and Letter of Credit (LC) facility limits across commercial banking partners.
• User Action: Review BG maturity dates and renewal schedules.
• How the data comes here:
  1. Originating Role: Commercial Banks and CFO.
  2. Database Table: bank_guarantees, credit_facilities.
  3. Trigger & API: GET /api/finance/bank-facilities.

================================================================================
12. DOMAIN: WORKFORCE MANAGER & HR MANAGER
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): WORKFORCE OVERVIEW & WORKER DATABASE
--------------------------------------------------------------------------------
• UI Display: Comprehensive worker database with photos, trade category (Carpenter, Bender, Mason, Helper), contractor agency name, and Aadhaar verification.
• User Action: Search worker by biometric RFID badge number.
• How the data comes here:
  1. Originating Role: Workforce onboarding clerk.
  2. Database Table: workers, contractor_agencies.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): HEADCOUNT AUDITS & BIOMETRIC ATTENDANCE MUSTER
--------------------------------------------------------------------------------
• UI Display: Real-time turnstile clock-in ledger across all sites:
  * Permanent Staff Present: 1,240 / 1,280 (96.8% attendance)
  * Labor Gang Turnout: 15,000 / 15,200 (98.6% mobilization)
  * Overtime (OT) Logged: 1,840 man-hours
• User Action: Click "Sync Daily Biometric Muster to Payroll Ledger".
• How the data comes here:
  1. Originating Role: Automated biometric turnstile facial/fingerprint scanner hardware at site access gates.
  2. Database Table: attendance_muster, biometric_punches.
  3. Trigger & API: POST /api/workforce/biometric/sync.
  4. Downstream Effect: Feeds Card 4 on Chairman Dashboard and validates daily labor muster invoices.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MACRO LABOR GANG MOBILIZATION
--------------------------------------------------------------------------------
• UI Display: Trade gang allocation matrix dispatching gangs across active slab pours:
  * Gang 1 (Bar Benders): 45 men assigned to Tower A 8th Floor Beam Grid.
  * Gang 2 (Shuttering Carpenters): 60 men assigned to Tower B Columns.
  * Gang 3 (Masons & Helpers): 110 men assigned to Podium Plastering.
• User Action: Click "Deploy Gangs to Concrete Pour #04".
• How the data comes here:
  1. Originating Role: Workforce Manager & Construction Manager coordination meeting.
  2. Database Table: labor_gangs, contractor_allocations.
  3. Trigger & API: POST /api/workforce/gangs/deploy.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SAFETY PASSPORTS & TOOL-BOX TALK RECORDS
--------------------------------------------------------------------------------
• UI Display: Mandatory Site Safety Passport register tracking ESI/PF registration, medical fitness, working-at-height training, and daily toolbox talk attendance.
• User Action: Click "Issue Site Safety Passport".
• How the data comes here:
  1. Originating Role: Site Safety Officer induction check.
  2. Database Table: safety_passports, training_records.
  3. Trigger & API: POST /api/workforce/safety-passport.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CORPORATE EMPLOYEE DIRECTORY
--------------------------------------------------------------------------------
• UI Display: Directory of permanent staff with site postings, professional certifications, and departmental hierarchy.
• User Action: Search employee directory.
• How the data comes here:
  1. Originating Role: HR Manager.
  2. Database Table: employees, departments.
  3. Trigger & API: GET /api/hr-manager/dashboard/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LEAVE APPLICATIONS & HANDOVER WORKFLOW
--------------------------------------------------------------------------------
• UI Display: Staff leave management portal with mandatory site handover note requirement.
• User Action: Review leave application -> Require site handover sign-off -> Click "Approve Leave".
• How the data comes here:
  1. Originating Role: Employee self-service.
  2. Database Table: leave_applications, handover_assignments.
  3. Trigger & API: POST /api/hr/leave/apply.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LABOR PRODUCTIVITY OUTPUT INDEX
--------------------------------------------------------------------------------
• UI Display: Benchmarking daily site outputs against standard CPWD labor constants:
  * Shuttering Erection: 1.8 sqm / carpenter-hour (CPWD Benchmark: 1.6 sqm - +12.5% productivity).
  * Rebar Tying: 0.18 MT / bender-shift (Passed standard).
• User Action: Run trade productivity report.
• How the data comes here:
  1. Originating Role: Quantity Surveyor verified quantities divided by Biometric gang hours.
  2. Database Table: labor_productivity, cpwd_benchmarks.
  3. Trigger & API: GET /api/workforce/productivity.

================================================================================
13. DOMAIN: COMMERCIAL SALES EXECUTIVE
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): DASHBOARD OVERVIEW & LEAD QUALIFICATION
--------------------------------------------------------------------------------
• UI Display: Sales performance summary: Active Leads (142), Hot Leads (38), Site Visits Scheduled (14), Monthly Quota Target vs Achieved (₹ 3.8 Cr / ₹ 5.0 Cr).
• User Action: Review hot prospects list.
• How the data comes here:
  1. Originating Role: Sales Executive interactions.
  2. Database Table: sales_leads, sales_quotas.
  3. Trigger & API: GET /api/sales-executive/summary/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MY LEADS & INBOUND SALES PIPELINE (CRM KANBAN)
--------------------------------------------------------------------------------
• UI Display: Visual Kanban pipeline tracking prospects: New Lead -> Qualified -> Site Visit Scheduled -> Negotiation -> Booking Won.
• User Action: Drag lead card from "Site Visit" to "Negotiation" -> Log meeting notes.
• How the data comes here:
  1. Originating Role: Digital marketing webhooks and direct site walk-ins.
  2. Database Table: sales_leads, lead_stages, interaction_notes.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): FOLLOW-UP CENTER & CUSTOMER ACTIVITY LOGS
--------------------------------------------------------------------------------
• UI Display: Scheduled customer calls, site visit calendar, customer feedback notes, and next follow-up reminders.
• User Action: Click "Log Call Result" -> Enter notes ("Client satisfied with 4th floor corner unit; requested 2% discount on clubhouse charges").
• How the data comes here:
  1. Originating Role: Sales Executive.
  2. Database Table: sales_activities, meeting_logs.
  3. Trigger & API: POST /api/sales-executive/activities/log.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PROPOSAL TRACKER & COMMERCIAL PROPOSAL BUILDER
--------------------------------------------------------------------------------
• UI Display: Contract proposal builder generating payment schedules:
  * Construction-Linked Plan (CLP): 10% on Booking, 10% on Foundation, 10% per Slab, 10% on Handover.
• User Action: Click "Generate Commercial Proposal PDF".
• How the data comes here:
  1. Originating Role: Sales Executive based on unit pricing rules.
  2. Database Table: sales_proposals, pricing_schedules.
  3. Trigger & API: POST /api/sales-executive/proposals/create.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): UNIT AVAILABILITY & FLOOR PLAN MATRIX
--------------------------------------------------------------------------------
• UI Display: Interactive tower floor plan grid:
  * Tower A - 8th Floor: Unit 801 (3BHK 1,850 sqft - Available, Green), Unit 802 (3BHK - Booked, Red), Unit 803 (2BHK - Blocked, Yellow).
• User Action: Click Unit 801 -> Click "Create Commercial Proposal".
• How the data comes here:
  1. Originating Role: Project Director provisions unit inventory master.
  2. Database Table: property_units, unit_bookings.
  3. Trigger & API: GET /api/sales/inventory/grid.
  4. Downstream Effect: Locks selected unit inventory for 48 hours upon receipt of initial booking advance token (₹ 5,00,000).

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): BOOKING TOKEN ADVANCES & OFFICIAL RECEIPTS
--------------------------------------------------------------------------------
• UI Display: Booking token collection desk recording initial token advance (e.g. ₹ 5,00,000 via UPI/NEFT) and generating official money receipt.
• User Action: Click "Issue Provisional Booking Token".
• How the data comes here:
  1. Originating Role: Property buyer and Sales Executive.
  2. Database Table: unit_bookings, advance_receipts.
  3. Trigger & API: POST /api/sales/bookings/create.

================================================================================
14. DOMAIN: MARKETING MANAGER & DIGITAL MARKETING TL/EXEC
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): EXECUTIVE SUMMARY & MULTI-CHANNEL AD BUDGET
--------------------------------------------------------------------------------
• UI Display: Monthly campaign spend allocation desk: Google Search Ads (₹ 4,50,000), Meta Instagram/FB (₹ 3,80,000), 99acres & MagicBricks (₹ 2,20,000), Outdoor Hoardings (₹ 1,50,000).
• User Action: Adjust monthly channel allocations and click "Save Marketing Budget".
• How the data comes here:
  1. Originating Role: Marketing Manager and Finance Director.
  2. Database Table: marketing_budgets, channel_allocations.
  3. Trigger & API: GET /api/marketing-manager/dashboard/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CAMPAIGN MANAGEMENT & AD PERFORMANCE (ROAS/CPL)
--------------------------------------------------------------------------------
• UI Display: Performance metrics: Cost Per Lead (CPL: ₹ 420), Cost Per Site Visit (₹ 1,850), and Return On Ad Spend (ROAS: 8.4x).
• User Action: Audit underperforming campaigns.
• How the data comes here:
  1. Originating Role: Campaign ad spend divided by CRM qualified lead conversions.
  2. Database Table: campaign_analytics, lead_conversions.
  3. Trigger & API: GET /api/marketing/analytics/roas.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): LEAD GENERATION CENTER & WEBHOOK LEAD INGESTION
--------------------------------------------------------------------------------
• UI Display: Inbound real-time lead queue parsing webhooks from Meta (Facebook/Instagram Lead Ads) and Google Search Ads.
• User Action: System automatically ingests prospect name, phone, email, project preference, and budget range -> instantly assigns to active Sales Executive.
• How the data comes here:
  1. Originating Role: External ad platform webhook triggers on ad form submission.
  2. Database Table: sales_leads, webhook_payload_logs.
  3. Trigger & API: POST /api/webhooks/leads/ingest.
  4. Downstream Effect: Pushes mobile notification to Sales Executive within 5 seconds for immediate customer call back.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CONTENT CREATION & SOCIAL MEDIA CALENDAR
--------------------------------------------------------------------------------
• UI Display: Social publishing calendar scheduling drone progress walk-throughs, concrete pour milestone reels, and customer handover testimonials.
• User Action: Click "Schedule Post to LinkedIn & Instagram".
• How the data comes here:
  1. Originating Role: Digital Marketing Executive.
  2. Database Table: social_posts, content_calendar.
  3. Trigger & API: POST /api/marketing/social/schedule.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SEO PERFORMANCE & WEBSITE HEALTH AUDITOR
--------------------------------------------------------------------------------
• UI Display: Organic search traffic, keyword ranking positions ("luxury apartments OMR", "flats in Chennai"), Core Web Vitals, and mobile landing page conversion rates.
• User Action: Review SEO audit recommendations.
• How the data comes here:
  1. Originating Role: Automated Google Search Console / Lighthouse audit runs.
  2. Database Table: seo_metrics, website_health.
  3. Trigger & API: GET /api/marketing/seo/audit.

================================================================================
15. DOMAIN: CLIENT & PROPERTY BUYER PORTAL
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): OVERVIEW (UNIT CONSTRUCTION MILESTONE TRACKER)
--------------------------------------------------------------------------------
• UI Display: Customer-facing progress dashboard:
  * Unit A-801 (3BHK Luxury Tower A)
  * Overall Construction Milestone: 62% Completed
  * Foundation: 100% Completed
  * 8th Floor Slab Casting: 100% Completed
  * Internal Brickwork & Conduit: In Progress (75%)
  * Plastering, Flooring & Woodwork: Upcoming
• User Action: Click "View Verified Job-Site Photos" to view date-stamped structural photos of their exact unit.
• How the data comes here:
  1. Originating Role: Senior Site Engineer pour card sign-off and DSR milestone submissions.
  2. Database Table: client_units, milestones, site_photos.
  3. Trigger & API: GET /api/client-portal/dashboard/org/{orgId}.
  4. Downstream Effect: Generates RERA-compliant stage demand notice for next 10% installment payment.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): CONSTRUCTION STAGES & VERIFIED JOB-SITE PHOTOS
--------------------------------------------------------------------------------
• UI Display: Curated date-stamped photo feed showing the buyer high-resolution photos of their specific tower and floor.
• User Action: Browse photo gallery.
• How the data comes here:
  1. Originating Role: Site Supervisor mobile photo telemetry uploads.
  2. Database Table: site_photos, client_unit_mappings.
  3. Trigger & API: GET /api/client-portal/photos/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): INVOICES & PAYMENTS (DEMANDS & TAX RECEIPTS)
--------------------------------------------------------------------------------
• UI Display: Payment schedule showing past payments received, GST breakdowns, and upcoming milestone demand notices with online UPI/NEFT payment gateway links.
• User Action: Click "Download Official Tax Receipt".
• How the data comes here:
  1. Originating Role: Finance Accounts billing clerk and milestone completions.
  2. Database Table: client_demand_notices, payment_receipts.
  3. Trigger & API: GET /api/client-portal/payments/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): 3D BLUEPRINTS & ARCHITECTURAL MODEL VIEWER
--------------------------------------------------------------------------------
• UI Display: Interactive Three.js 3D model viewer allowing the client to rotate, zoom, and inspect their unit floor plan, electrical conduit runs, and finish schedules.
• User Action: Rotate 3D unit plan.
• How the data comes here:
  1. Originating Role: Consulting Architect CAD/BIM model export.
  2. Database Table: cad_models, unit_blueprints.
  3. Trigger & API: GET /api/client-portal/blueprints/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SNAG & WARRANTY (5-YEAR DLP SNAG TICKETS)
--------------------------------------------------------------------------------
• UI Display: Snagging portal allowing property owners to raise pre-handover snag tickets (e.g. tile chipped, door latch loose) and track repair progress under the 5-year Defect Liability Period warranty.
• User Action: Click "Raise Snag Ticket" -> Upload photo of snag.
• How the data comes here:
  1. Originating Role: Property buyer.
  2. Database Table: snag_tickets, rectification_logs.
  3. Trigger & API: POST /api/client-portal/snags/create.
  4. Downstream Effect: Dispatches repair order to QA/QC Engineer and trade contractor.

================================================================================
16. DOMAIN: VENDOR / SUPPLIER PORTAL
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): OVERVIEW & ACTIVE QUOTATIONS
--------------------------------------------------------------------------------
• UI Display: Vendor dashboard showing awarded purchase orders, pending bids, shipment delivery schedules, and payment settlement ledgers.
• User Action: Review open RFQ bids.
• How the data comes here:
  1. Originating Role: Procurement Manager RFQs.
  2. Database Table: rfq_requests, purchase_orders.
  3. Trigger & API: GET /api/vendor-portal/dashboard/org/{orgId}.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): RFQ QUOTATIONS (BIDDING DESK)
--------------------------------------------------------------------------------
• UI Display: Supplier bidding desk:
  * RFQ #RFQ-2026-STEEL-09: 42 MT Fe550D TMT Rebar delivery to Chennai OMR site.
  * Supplier Rate Input: ₹ 58,500 / MT (Includes freight & transit insurance).
• User Action: Click "Submit Commercial Bid" -> Upon award, click "Acknowledge PO-2026-0042 & Upload Mill Test Certificate (MTC)".
• How the data comes here:
  1. Originating Role: Procurement Manager floats RFQ to empaneled steel vendors.
  2. Database Table: rfq_requests, vendor_bids, purchase_orders.
  3. Trigger & API: POST /api/vendor-portal/quotes/submit.
  4. Downstream Effect: Transmits dispatch notice to Store Manager and unlocks weighbridge gate pass entry.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PURCHASE ORDERS (PO ACKNOWLEDGMENT & STAGING)
--------------------------------------------------------------------------------
• UI Display: Purchase Order staging desk showing material specs, delivery deadline, and payment terms.
• User Action: Click "Accept PO & Stage for Dispatch".
• How the data comes here:
  1. Originating Role: Procurement Manager authorized PO.
  2. Database Table: purchase_orders.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): DELIVERY CHALLANS & MILL TEST CERTIFICATE (MTC)
--------------------------------------------------------------------------------
• UI Display: Gate pass document upload desk where supplier attaches weighbridge slip and NABL-certified steel mill heat test certs.
• User Action: Click "Upload Delivery Challan & Dispatch Trailer".
• How the data comes here:
  1. Originating Role: Supplier Logistics Team.
  2. Database Table: delivery_challans, mill_test_certificates.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): PAYMENTS & INVOICES (3-WAY MATCH & TDS RECEIPTS)
--------------------------------------------------------------------------------
• UI Display: Invoice settlement ledger tracking matched 3-way invoices, RTGS payment bank reference numbers, and Form 16A TDS withholding certificates.
• User Action: Click "Download Form 16A TDS Withholding Certificate".
• How the data comes here:
  1. Originating Role: Finance & Accounts disbursal runs.
  2. Database Table: payment_vouchers, tax_deductions.

================================================================================
17. DOMAIN: SUPER ADMIN
================================================================================

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): SYSTEM OVERVIEW & TENANT PLATFORM METRICS
--------------------------------------------------------------------------------
• UI Display: Enterprise platform metrics: Active Tenants (12), Total Concurrent Users (1,480), Monthly Recurring Revenue (MRR), Infrastructure CPU/Memory Load, and AI microservice health.
• User Action: Audit system performance metrics.
• How the data comes here:
  1. Originating Role: System daemon health checks.
  2. Database Table: system_metrics, tenant_configs.
  3. Trigger & API: GET /api/admin/system/overview.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): MULTI-TENANT ORGANIZATION MANAGEMENT
--------------------------------------------------------------------------------
• UI Display: Tenant provisioning desk managing isolated organizations (BuildWell Constructions Ltd, Org #1).
• User Action: Click "Create Organization Tenant" -> Enter Org Name, Domain, Currency (INR ₹), Timezone (Asia/Kolkata), RERA Reg Number.
• How the data comes here:
  1. Originating Role: Super Administrator.
  2. Database Table: organizations, tenant_configs.
  3. Trigger & API: POST /api/admin/organizations.
  4. Downstream Effect: Creates database schema partition and seeds initial Chairman and Director root accounts.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): ROLE-BASED ACCESS CONTROL (RBAC PERMISSION MATRIX)
--------------------------------------------------------------------------------
• UI Display: Granular permission matrix across all 22 system roles.
• User Action: Toggle permissions for Financial Approval, GFC Blueprint Signoff, Pour Card Authorization.
• How the data comes here:
  1. Originating Role: Security Officer / Super Admin.
  2. Database Table: roles, permissions, role_permissions.
  3. Trigger & API: PUT /api/admin/roles/permissions.
  4. Downstream Effect: Enforces endpoint security guards across Spring Boot API controllers.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): JWT SECURITY & SESSION GUARDS
--------------------------------------------------------------------------------
• UI Display: Active token session manager tracking active login IPs, token expiry times, and session revocation controls.
• User Action: Click "Revoke Compromised Session".
• How the data comes here:
  1. Originating Role: Spring Security JWT Authentication Filter.
  2. Database Table: user_sessions, refresh_tokens.

--------------------------------------------------------------------------------
SUBDOMAIN (SIDEBAR): TAMPER-PROOF DATABASE AUDIT TRAIL (CDC)
--------------------------------------------------------------------------------
• UI Display: Real-time Change Data Capture (CDC) audit ledger showing Timestamp, Actor IP, Entity Name, Action (INSERT/UPDATE/DELETE), and Before/After JSON state.
• User Action: Search audit trail by Project ID or User ID.
• How the data comes here:
  1. Originating Role: Automated JPA Entity Listeners and database triggers.
  2. Database Table: audit_logs, system_event_trail.
  3. Processing & Delivery: Immutable log ensuring legal compliance for RERA and arbitration proceedings.

================================================================================
DEPLOYMENT COST BREAKDOWN
================================================================================

1. Production Cloud Architecture Breakdown (AWS + TiDB Cloud)
- App Server Cluster (Spring Boot): 2x AWS EC2 t4g.xlarge (4 vCPU, 16GB RAM ARM Graviton2) Multi-AZ Load Balanced: ₹ 17,200 / mo ($ 208 / mo)
- Frontend Server (Next.js SSR): 2x AWS EC2 t4g.medium (2 vCPU, 4GB RAM) Auto-scaled behind ALB: ₹ 4,300 / mo ($ 52 / mo)
- Database Cluster (Cloud TiDB / MySQL): Dedicated TiDB Cluster (2 Compute Nodes, 3 TiKV Storage Nodes, 250GB NVMe) 99.999% SLA: ₹ 38,500 / mo ($ 465 / mo)
- Object Storage (CAD Drawings & Photos): AWS S3 Standard (1 TB Storage + 500 GB egress) KMS Encrypted: ₹ 3,100 / mo ($ 38 / mo)
- Content Delivery Network (CDN): AWS CloudFront Edge Caching (<50ms site edge delivery): ₹ 2,400 / mo ($ 29 / mo)
- AI Computer Vision Inference: AWS ECS Fargate Task (OpenCV / YOLOv8 inference): ₹ 8,200 / mo ($ 99 / mo)
- Domain, SSL & DNS Routing: AWS Route 53 + ACM Wildcard SSL (*.buildconerp.com): ₹ 950 / mo ($ 12 / mo)
- Backup & Disaster Recovery (DR): Automated Point-in-Time Recovery (PITR) + Daily S3 Glacier snapshots: ₹ 3,800 / mo ($ 46 / mo)
- Application Monitoring & APM: CloudWatch Logs + Sentry Error Reporting (24/7 telemetry & SMS paging): ₹ 4,500 / mo ($ 55 / mo)
- TOTAL MONTHLY CLOUD OPEX: ₹ 82,950 / month ($ 1,004 / month)

2. Comparative On-Premises Data Center CAPEX Outlay (5-Year Lifecycle)
- Primary Database & App Server: Dell PowerEdge R650xs (2x Intel Xeon Silver 4314, 64GB DDR4 ECC, 2x 960GB NVMe RAID-1): ₹ 5,80,000 ($ 7,000)
- Failover Standby Server: Dell PowerEdge R650xs (Matching DR Replica Server): ₹ 5,80,000 ($ 7,000)
- Network Attached Storage (NAS): Synology RackStation RS2423+ (12-Bay, 24 TB Enterprise SATA RAID-6 for CAD vault): ₹ 3,40,000 ($ 4,100)
- Enterprise Firewall & VPN: Fortinet FortiGate 60F Unified Threat Management (UTM) with IPsec site VPNs: ₹ 1,25,000 ($ 1,500)
- Power Backup & Online UPS: APC Smart-UPS RT 5000VA On-Line 230V with external battery pack: ₹ 1,85,000 ($ 2,230)
- Software Licenses & OS: Ubuntu Linux LTS (Free), MySQL Enterprise Edition or Community Cluster (Free): ₹ 50,000 ($ 600)
- Rack & Passive Cabling: 42U Server Rack, Patch Panels, Cat6A Cabling & Dual Gigabit Switches: ₹ 90,000 ($ 1,080)
- TOTAL ONE-TIME CAPEX OUTLAY: ₹ 19,50,000 ($ 23,510)

================================================================================
OFFICIAL SOURCE CODE REPOSITORY
================================================================================
Git Clone Link: https://github.com/sathiyazenelait-spec/erp_construction.git

================================================================================
END OF COMPLETE WORKFLOW SPECIFICATION DOCUMENT
================================================================================
'''

def main():
    # Write plain text
    with open(TEXT_PATH, "w", encoding="utf-8") as f:
        f.write(script_content)
    print(f"Text file written to: {TEXT_PATH} ({len(script_content)} chars)")

    # Write Markdown
    with open(MD_PATH, "w", encoding="utf-8") as f:
        f.write(script_content)
    print(f"Markdown file written to: {MD_PATH}")

    # Write Artifact
    os.makedirs(ARTIFACT_DIR, exist_ok=True)
    with open(ARTIFACT_MD_PATH, "w", encoding="utf-8") as f:
        f.write(script_content)
    print(f"Artifact written to: {ARTIFACT_MD_PATH}")

    # Copy to public
    os.makedirs(PUBLIC_DIR, exist_ok=True)
    pub_txt = os.path.join(PUBLIC_DIR, "BuildCon_ERP_Complete_Full_Workflow_Document.txt")
    pub_md = os.path.join(PUBLIC_DIR, "BuildCon_ERP_Complete_Full_Workflow_Document.md")
    with open(pub_txt, "w", encoding="utf-8") as f:
        f.write(script_content)
    with open(pub_md, "w", encoding="utf-8") as f:
        f.write(script_content)
    print("Copied to public folder successfully.")

    # Write Word Document
    doc = docx.Document()
    for s in doc.sections:
        s.page_width = Inches(8.27)
        s.page_height = Inches(11.69)
        s.top_margin = Inches(0.8)
        s.bottom_margin = Inches(0.8)
        s.left_margin = Inches(0.8)
        s.right_margin = Inches(0.8)

    normal_style = doc.styles['Normal']
    normal_style.font.name = 'Calibri'
    normal_style.font.size = Pt(9.5)
    normal_style.font.color.rgb = RGBColor(30, 41, 59)

    p_pre = doc.add_paragraph()
    p_pre.paragraph_format.space_before = Pt(0)
    p_pre.paragraph_format.space_after = Pt(2)
    r_pre = p_pre.add_run("BUILDCON ENTERPRISE CONSTRUCTION ERP")
    r_pre.font.size = Pt(11)
    r_pre.font.bold = True
    r_pre.font.color.rgb = RGBColor(2, 132, 199)

    h1_p = doc.add_paragraph()
    h1_p.paragraph_format.space_before = Pt(2)
    h1_p.paragraph_format.space_after = Pt(10)
    r_h1 = h1_p.add_run("Complete Role & Real Sidebar Workflow Specification")
    r_h1.font.size = Pt(18)
    r_h1.font.bold = True
    r_h1.font.color.rgb = RGBColor(15, 23, 42)

    lines = script_content.splitlines()
    for line in lines:
        if line.startswith("======="):
            continue
        elif line.startswith("DOMAIN:"):
            h_dom = doc.add_heading(line, level=1)
            h_dom.paragraph_format.space_before = Pt(14)
            h_dom.paragraph_format.space_after = Pt(4)
        elif line.startswith("SUBDOMAIN (SIDEBAR):"):
            h_sub = doc.add_heading(line, level=2)
            h_sub.paragraph_format.space_before = Pt(10)
            h_sub.paragraph_format.space_after = Pt(2)
        elif line.startswith("CARD "):
            p_c = doc.add_paragraph()
            p_c.paragraph_format.space_before = Pt(6)
            p_c.paragraph_format.space_after = Pt(2)
            r_c = p_c.add_run(line)
            r_c.font.bold = True
            r_c.font.size = Pt(10)
            r_c.font.color.rgb = RGBColor(2, 132, 199)
        elif line.startswith("HOW THE DATA COMES HERE"):
            p_how = doc.add_paragraph()
            p_how.paragraph_format.space_before = Pt(8)
            p_how.paragraph_format.space_after = Pt(2)
            r_h = p_how.add_run(line)
            r_h.font.bold = True
            r_h.font.size = Pt(10)
            r_h.font.color.rgb = RGBColor(180, 83, 9)
        elif line.strip().startswith("•") or line.strip().startswith("-") or line.strip().startswith("*"):
            p_item = doc.add_paragraph(line)
            p_item.paragraph_format.space_before = Pt(1)
            p_item.paragraph_format.space_after = Pt(1)
            p_item.paragraph_format.line_spacing = 1.1
            p_item.runs[0].font.size = Pt(9.5)
        elif line.strip():
            p_body = doc.add_paragraph(line)
            p_body.paragraph_format.space_before = Pt(2)
            p_body.paragraph_format.space_after = Pt(2)
            p_body.paragraph_format.line_spacing = 1.1
            p_body.runs[0].font.size = Pt(9.5)

    for target in DOCX_PATHS:
        try:
            doc.save(target)
            print(f"Docx saved to: {target} ({os.path.getsize(target)} bytes)")
        except Exception as e:
            print(f"Error saving {target}: {e}")

if __name__ == "__main__":
    main()
