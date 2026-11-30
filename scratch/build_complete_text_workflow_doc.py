# -*- coding: utf-8 -*-
"""
BuildCon ERP - Complete Text Workflow Specification Generator across All Roles
Formats every role, subdomain, card, modal action, and data provenance ("how the data comes here").
"""

import os
import sys

BASE_DIR = r"c:\Users\DELL\Documents\erp_construction_project"
PUBLIC_DIR = os.path.join(BASE_DIR, "erp_construction_project", "buildcon-erp", "public")
ARTIFACT_DIR = r"C:\Users\DELL\.gemini\antigravity\brain\2b854b08-d727-425c-b15c-d6b49951d524"

doc_text = """# BUILDCON ERP — COMPLETE ROLE-BASED TEXT WORKFLOW & CLIENT DEMONSTRATION DOCUMENT

**Document Classification:** Production Enterprise Architecture & Client Demonstration Runbook  
**Target Enterprise:** BuildWell Constructions Ltd (Tenant ID: Org #1)  
**Lead System Architect:** Er. Sathiyanathan, Lead Construction ERP Architect  
**Statutory & Technical Standards:** IS 456:2000, IS 1786, CPWD Measurement Book (MB), RERA Section 4, GST 18%, TDS Section 194C/J  
**Official Source Repository:** https://github.com/sathiyazenelait-spec/erp_construction.git  

================================================================================
TABLE OF DOMAINS & ROLES COVERED:
1. Domain: Chairman & Managing Director (Executive Boardroom Governance)
2. Domain: Project Director & Business Director (Operational Strategy & Initiation)
3. Domain: Project Manager (Project Command Center & Execution Management)
4. Domain: Quantity Surveyor (QS) (Commercial Estimation, Rates & Measurement)
5. Domain: Procurement Manager (Supply Chain, RFQ Bidding & Purchase Orders)
6. Domain: Store Manager & Weighbridge (Physical Stock, GRN & Gate Entries)
7. Domain: Site Supervisor & Construction Manager (Field Operations & DSR)
8. Domain: Senior Site Engineer (GFC CAD Drawings, Pour Cards & Slump Tests)
9. Domain: QA/QC Engineer (Quality Checklists, Concrete Cube Breaks & NCRs)
10. Domain: Subcontractor (Trade Portal, Measurement Submissions & RA Claims)
11. Domain: Finance & Accounts / Finance Director (Controllership, 3-Way Match & Disbursals)
12. Domain: Workforce Manager & HR Manager (Biometric Muster, Gangs & Safety Passports)
13. Domain: Commercial Sales Executive (Inbound Leads, Proposals & Unit Booking)
14. Domain: Marketing Manager & Digital Marketing TL/Exec (Campaigns, ROAS & Webhooks)
15. Domain: Client & Property Buyer Portal (Milestone Tracking, Photo Stream & DLP Snags)
16. Domain: Vendor / Supplier Portal (RFQ Quotations, PO Awards & Mill Test Certificates)
================================================================================

================================================================================
1. DOMAIN: CHAIRMAN & MANAGING DIRECTOR
================================================================================
Role Focus: Executive Boardroom Governance, Capital Authorizations, Portfolio Valuation, and Strategic Interventions.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) EXECUTIVE SUMMARY
--------------------------------------------------------------------------------

CARD 1: TOTAL PROJECTS CARD
- UI Display: "Total Projects: 18" (Breakdown badges: 12 Active | 4 Delayed | 2 Planning)
- User Action: Click "Total Projects" / "View Details"
- Target Screen: Modal Dialog `TOTAL_PROJECTS` (Project-Wise Detailed Grid)
  - What it displays:
    * Project Location (e.g., Chennai OMR Express, Chennai Porur Lake, Siruseri IT Corridor, Mount Road Core)
    * Typology / Area (Metropolitan SEZ vs District HQ Commercial Hub)
    * Architect Spec (Sridhar & Associates, Studio Morph Architects, L&T Architectural Cell)
    * Size & Floors (35,000 sq.ft to 75,000 sq.ft built-up area; G+3 to G+11 floors)
    * Financials: Target Budget (₹ 95.0 Lakhs) vs Actual Expenses (₹ 74.0 Lakhs)
    * Schedule Progress: Physical Progress 78% vs Planned 80%
- Secondary Action: Click "Inspect Dossier" on any individual project card
- Target Screen: Complete Project Dossier Modal (`ProjectDetailModal.tsx`)
  * Tab 1: Project Overview
    - Client Developer Name & Rating (e.g., Brigade Infrastructure, 4.8/5.0)
    - Target Budget, Actual Cumulative Spend, Cost Variance (CV)
    - Schedule Progress: Actual (65%) vs Planned (70%), Schedule Variance (SV)
    - Milestones Timeline: Site Handover Date, Baseline Handover Date, Forecast Completion Date
    - Site Command Leadership: Assigned Project Manager & Senior Site Engineer
  * Tab 2: Engineering and Workforce Specs
    - Structural Framing System: RCC Framed Structure / Post-Tensioned Flat Slab / Structural Steel Truss
    - Architect Spec & GFC Design Plan: Approved architectural blueprint reference numbers
    - Physical Dimensions: Total Built-up Area (sq.ft) and Floor Slabs
    - Workforce Deployment: Active Headcount, Trade Gang Allocation (Bar Benders: 45, Carpenters: 60, Helpers: 110)
    - Safety Record: Zero Lost Time Injury (LTI) Days, ESI/PF Safety Passport ratio
  * Tab 3: AI Risk & Board Directives
    - AI Computer Vision Hazard Warnings: Honeycombing in concrete, PPE missing, perimeter fall risk
    - AI Suggested Budget & Monte Carlo estimated finish hours
    - Board Remarks: Direct executive notes and directives recorded to site ledger
    - Active Issues List: Material stockout warnings, subcontractor non-compliances

HOW THE DATA COMES HERE (DATA PROVENANCE):
- Target Budget:
  1. Originating Role: Awarded in Client Tender. Project Director initializes the project via Project Initializer Form (`POST /api/director/projects/create`) and sets WBS budget limits via Scope Allocator (`POST /api/director/budget/allocate`).
  2. Database Table: MySQL `projects` table (columns: `budget`, `target_budget`) and `project_budgets`.
  3. Processing & Delivery: `ChairmanController.getDashboardStatsUnified(orgId)` queries `projectRepository.findByOrganizationId(orgId)`, aggregates `totalBudget` (₹ 12.50 Cr) and passes per-project `targetBudget` to the Next.js frontend state.
- Actual Cost / Spend:
  1. Originating Role: Subcontractors submit Running Account (RA) bills. Quantity Surveyor certifies physical Measurement Book (MB) -> Project Manager approves -> Finance disburses voucher.
  2. Database Table: `progress_claims` (`amount_requested`, `status='APPROVED'`) and `cost_center_vouchers`.
  3. Processing & Delivery: `ChairmanController` queries `progressClaimRepository.findByProjectId(p.getId())`, summing approved claims to compute `actualCost` per project and `totalExpenses` (₹ 9.50 Cr).
- Location, Typology, Architect Spec, Size:
  1. Originating Role: Project Director and Lead Structural Architect during project provisioning.
  2. Database Table: `projects.location`, `projects.location_type`, `projects.architect_name`, `projects.builtup_sqft`, `projects.floors`.
  3. Processing & Delivery: Delivered directly via the unified project entity payload to Next.js.
- Engineering & Workforce Specs:
  1. Originating Role: Senior Site Engineer uploads GFC drawings; Workforce Manager syncs daily turnstile biometric clock-in muster.
  2. Database Table: `engineering_drawings.structural_frame` and `biometric_muster.total_present`.
  3. Processing & Delivery: Aggregated daily into `labourCount` (15,000 workforce) and displayed in Dossier Tab 2.
- AI Risk & Board Directives:
  1. Originating Role: Python AI microservice (port 8001) processes field photos; Chairman enters directives in Executive Portal.
  2. Database Table: `project_alerts`, `ai_hazard_warnings`, and `chairman_tickets`.
  3. Processing & Delivery: Delivered via REST into Dossier Tab 3.

CARD 2: TOTAL BUDGET CARD
- UI Display: "Total Budget: ₹ 12.50 Cr" (Target Budget across enterprise portfolio)
- User Action: Click "Total Budget" / "View Details"
- Target Screen: Modal Dialog `TOTAL_BUDGET`
  - What it displays: Allocated Capital per Cost Center (Civil Structure 52%, MEP 18%, Finishes 15%, Façade 10%, Contingency 5%), Committed Liabilities, and Uncommitted Funds.
- How the data comes here:
  - Originating Role: Finance Director & Project Director in Budget & Scope Allocator.
  - Database Table: `project_budgets` and `cost_centers`.
  - Processing: `ChairmanController` aggregates `SUM(budget)` grouped by cost center.

CARD 3: CLAIMS & EXPENSES CARD
- UI Display: "Claims & Expense: ₹ 9.50 Cr" (Cumulative Certified Contractor Disbursals)
- User Action: Click "Claims & Expense" / "View Details"
- Target Screen: Modal Dialog `CLAIMS_EXPENSE`
  - What it displays: Approved Trade Claims (Concrete ₹4.2 Cr, Steel Rebar ₹2.8 Cr, MEP ₹1.5 Cr, Finishing ₹1.0 Cr), Pending Vouchers, and 5% Retention Money Withheld (₹ 47.5 Lakhs).
- How the data comes here:
  - Originating Role: Subcontractors submit RA bills certified by QS Meenakshi.
  - Database Table: `progress_claims`, `measurement_book_entries`, `accounts_payable`.
  - Processing: Filtered on `status = 'APPROVED' OR status = 'PAID'`.

CARD 4: WORKFORCE MUSTER CARD
- UI Display: "Active Workforce: 1,240 Staff | 15,000 Site Labor"
- User Action: Click "Staff" / "View Details"
- Target Screen: Modal Dialog `STAFF`
  - What it displays: Headcount by trade gang: Bar Benders (3,800), Shuttering Carpenters (4,200), Masons (2,500), Helpers & Riggers (4,500), Site Engineers (420), Supervisors (180).
- How the data comes here:
  - Originating Role: Biometric RFID/Facial Recognition Turnstiles at 10 active site gates.
  - Database Table: `biometric_muster`, `contractor_gang_muster`.
  - Processing: Synchronized every 15 minutes by `WorkforceManagerService`.

CARD 5: HEAVY PLANT & MACHINERY FLEET CARD
- UI Display: "Machinery Operational: 94%" (30 Active / 2 Under Service)
- User Action: Click "Equipment" / "View Details"
- Target Screen: Modal Dialog `EQUIPMENT`
  - What it displays: Tower Cranes (6 units, 100% up), Boom Placer Concrete Pumps (4 units, 100% up), Transit Mixers (14 units, 2 under scheduled 500-hour service), Diesel Generators (8 units).
- How the data comes here:
  - Originating Role: Store Manager & Site Supervisor equipment shift logs.
  - Database Table: `heavy_machinery`, `equipment_logs`.
  - Processing: Calculates operational availability percentage = `(Active / Total) * 100`.

--------------------------------------------------------------------------------
SUBDOMAIN: 2.) CAPEX APPROVAL ENGINE
--------------------------------------------------------------------------------
- UI Display: Requisitions exceeding ₹ 25,00,000 requiring Chairman Boardroom sanction.
  * e.g., Purchase Requisition for Potain Tower Crane 50m Jib (₹ 68,00,000) for Metro Package 2.
- User Action: Click "Review Capital Justification" -> Click "Approve Capex" or "Reject Capex".
- How the data comes here:
  1. Originating Role: Procurement Manager initiates capital requisition -> Project Director endorses.
  2. Database Table: `capex_requests` (`id`, `asset_name`, `amount`, `roi_months`, `status`).
  3. Trigger & API: `POST /api/chairman/capex/approve` updates status to `APPROVED`.
  4. Downstream Effect: Unlocks Procurement PO creation; notifies Finance Director to allocate bank facility/LC.

--------------------------------------------------------------------------------
SUBDOMAIN: 3.) PREDICTIVE DELAY HOTSPOTS & URGENT STRATEGIC INTERVENTIONS
--------------------------------------------------------------------------------
- UI Display: Critical-path delay heat-map flagging high-risk sites.
  * e.g., Kovai Grand Convention Expo: 14 days delay on podium slab due to rebar supply bottleneck.
- User Action: Click "Issue Strategic Directive" -> Enter directive ("Mandate emergency secondary vendor supply from Tata Tiscon; mobilize 20 extra bar benders") -> Click "Dispatch Board Directive".
- How the data comes here:
  1. Originating Role: Python AI schedule variance engine flags delayed milestone.
  2. Database Table: `executive_directives`, `chairman_tickets`.
  3. Trigger & API: `POST /api/chairman/directives` broadcasts directive to Project Director and Project Manager.
  4. Downstream Effect: Project Manager receives high-priority red alert banner on Project Command Center.


================================================================================
2. DOMAIN: PROJECT DIRECTOR & BUSINESS DIRECTOR
================================================================================
Role Focus: Multi-Project WBS Allocation, Baseline Scheduling, EPC Tenders, and Stakeholder Relationships.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) PROJECT INITIALIZER FORM
--------------------------------------------------------------------------------
- UI Display: New project registration modal with fields: Project Name, Client Developer, Site Boundary Coordinates, RERA Sanction ID, Municipal Approval ID, Contract Value, Start Date, Target Handover.
- User Action: Fill form and click "Initialize Project & Commission WBS".
- How the data comes here:
  1. Originating Role: Project Director enters contract specs from awarded tender letter of intent (LOI).
  2. Database Table: `projects`, `project_metadata`, `rera_compliance_records`.
  3. Trigger & API: `POST /api/director/projects/create`.
  4. Downstream Effect: Provisions project workspace for the Project Manager, Quantity Surveyor, and Site Engineers.

--------------------------------------------------------------------------------
SUBDOMAIN: 2.) BUDGET & SCOPE ALLOCATOR (WBS)
--------------------------------------------------------------------------------
- UI Display: Master cost center slider allocating budget ceilings across WBS packages:
  * Civil & Structural Shell: ₹ 30.2 Cr
  * MEP & Firefighting Services: ₹ 10.5 Cr
  * Architectural Finishes & Façade: ₹ 8.7 Cr
  * External Development & Roads: ₹ 5.2 Cr
  * Contingency & Escalation Buffer: ₹ 3.5 Cr
- User Action: Click "Freeze WBS Cost Allocations".
- How the data comes here:
  1. Originating Role: Project Director enters approved contract budget breakdown.
  2. Database Table: `cost_centers`, `project_budgets`.
  3. Trigger & API: `POST /api/director/budget/allocate`.
  4. Downstream Effect: Enforces strict cost ceiling guards when Quantity Surveyor generates the BOQ.

--------------------------------------------------------------------------------
SUBDOMAIN: 3.) BASELINE GANTT SCHEDULER
--------------------------------------------------------------------------------
- UI Display: Interactive CPM/PERT Gantt chart showing critical path milestones: Foundation, Plinth, Podium, Typical Slabs 1-10, MEP Risers, Finishing, Testing & Commissioning, Handover.
- User Action: Drag timeline dependencies and click "Freeze Contract Baseline".
- How the data comes here:
  1. Originating Role: Planning Engineer & Project Director.
  2. Database Table: `project_tasks`, `task_dependencies`, `baseline_schedules`.
  3. Trigger & API: `PUT /api/director/schedules/baseline`.
  4. Downstream Effect: Sets the baseline against which Project Manager schedule variance (SV) is measured.


================================================================================
3. DOMAIN: PROJECT MANAGER (PROJECT COMMAND CENTER)
================================================================================
Role Focus: Site Command, Subcontractor Ratings, Budget Burn Monitoring, and Task Approvals.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) EXECUTIVE SUMMARY DOSSIER
--------------------------------------------------------------------------------
- UI Display: 6 Dynamic KPI Cards:
  * Project Value: ₹ 58.10 Cr
  * Certified Progress: 62%
  * Budget Used: 56%
  * Profit Margin: 18%
  * Pending Approvals: 0
  * Delay Risk: Low
- User Action: Click "Click to view detailed view with dynamic with mysql by organization with project wise".
- Target Screen: Project Command Dossier Modal.
- How the data comes here:
  1. Originating Role: Aggregated in real time from all site sub-modules.
  2. Database Table: `projects`, `pm_command_tasks`, `progress_claims`.
  3. Trigger & API: `GET /api/project-manager/summary/org/{orgId}?projectName={name}`.
  4. Processing: Calculates dynamic averages for the filtered project and returns live JSON metrics.

--------------------------------------------------------------------------------
SUBDOMAIN: 2.) PROJECT BUDGET BURN MTD AREA CHART
--------------------------------------------------------------------------------
- UI Display: Area chart showing Month 1, Month 2, Month 3, Month 4 spend curves (₹ 0 to ₹ 10.0 Cr scale), plotting Planned Budget vs Actual Spend.
- User Action: Hover on data points to view Cost Variance (CV) and Schedule Variance (SV).
- How the data comes here:
  1. Originating Role: Monthly approved contractor progress claims and store material consumption.
  2. Database Table: `budget_burn_monthly`, `cost_center_vouchers`.
  3. Trigger & API: `GET /api/project-manager/budget-burn/org/{orgId}`.

--------------------------------------------------------------------------------
SUBDOMAIN: 3.) SUBCONTRACTORS PROGRESS RATING
--------------------------------------------------------------------------------
- UI Display: Trade Contractor Performance Ledger:
  * Concrete Specialist: Completion 100% | Status: Completed
  * MEP Contractor (Voltech): Completion 92% | Status: On Track
  * Interior Finisher: Completion 88% | Status: On Track
- User Action: Click any subcontractor row to view certified MB records and quality pass rates.
- How the data comes here:
  1. Originating Role: Subcontractor trade contracts and QS certified progress.
  2. Database Table: `subcontractors`, `trade_contracts`.
  3. Trigger & API: `GET /api/project-manager/subcontractors/org/{orgId}`.

--------------------------------------------------------------------------------
SUBDOMAIN: 4.) INTERACTIVE COMMAND TASKS LEDGER & PROCEED ALL PIPELINE
--------------------------------------------------------------------------------
- UI Display: Live Site Requisition and Verification Ledger:
  * Task 1: "Verify earthwork measurements" (Assigned to: Meenakshi - QS) | Status: Completed
  * Task 2: "Approve steel purchase requisition (42 MT Fe550D TMT Rebar Authorized)" (Assigned to: Venkatesh - Procurement) | Status: Completed
  * Task 3: "Review QC concrete cube tests (M35 Grade 28-day break tests: 38.4 MPa - Passed)" (Assigned to: Karthick - Senior Eng) | Status: Completed
  * Task 4: "Process subcontractor billing claims (Claim #SC-104 Reconciled & Released)" (Assigned to: Ramesh - Finance) | Status: Completed
- User Action 1: Click any task badge to cycle status (`PENDING -> IN_PROGRESS -> REVIEW -> COMPLETED`).
- User Action 2: Click "Proceed All Tasks" button for batch sign-off during site coordination meetings.
- How the data comes here:
  1. Originating Role: Dispatched from respective site engineering personas.
  2. Database Table: `pm_command_tasks` (`id`, `title`, `assignee`, `role`, `status`, `organization_id`).
  3. Trigger & API: `PUT /api/project-manager/tasks/{taskId}/cycle` or `POST /api/project-manager/tasks/proceed-all`.
  4. Downstream Effect: Updates task ledger, writes immutable audit record to `audit_logs`, and unlocks downstream payment releases in Finance & Accounts.


================================================================================
4. DOMAIN: QUANTITY SURVEYOR (QS)
================================================================================
Role Focus: BOQ Generation, Rate Analysis, CPWD Measurement Book Certification, and Retention Ledgers.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) BILL OF QUANTITIES (BOQ) GENERATOR
--------------------------------------------------------------------------------
- UI Display: Hierarchical BOQ items categorized by:
  * Substructure: Earthwork, PCC 1:4:8, RCC Footings M30, Plinth Beams.
  * Superstructure: Columns M35, Slabs & Beams M30, Fe550D TMT Rebar tying.
  * Masonry & Finishes: 200mm Solid Blockwork, Internal Gypsum Plastering, 600x600mm Vitrified Tiles.
- User Action: Click "Export BOQ to Excel" or "Update Unit Rate".
- How the data comes here:
  1. Originating Role: Quantity Surveyor enters architectural takeoff quantities from structural drawings.
  2. Database Table: `boq_items` (`item_code`, `description`, `unit`, `quantity`, `rate`, `amount`).
  3. Trigger & API: `GET /api/quantity-surveyor/dashboard/org/{orgId}`.
  4. Downstream Effect: Establishes consumption caps for Procurement Manager material requisitions.

--------------------------------------------------------------------------------
SUBDOMAIN: 2.) SUBCONTRACTOR MEASUREMENT BOOK (MB) CERTIFICATION
--------------------------------------------------------------------------------
- UI Display: Digital Measurement Book (L x B x D) entry ledger:
  * e.g., MB Entry #104: 4th Floor Slab Concrete pour - 320 cum certified; Shuttering - 1,450 sqm certified.
- User Action: Compare physical tape measurements against structural GFC drawings -> Click "Certify MB Entry".
- How the data comes here:
  1. Originating Role: Subcontractor submits raw measurements from site work.
  2. Database Table: `measurement_book_entries` (`id`, `subcontractor_id`, `length`, `breadth`, `depth`, `certified_qty`).
  3. Trigger & API: `POST /api/subcontractor/claims/measurements`.
  4. Downstream Effect: Becomes the mandatory certified attachment enabling Project Manager to approve contractor claims.


================================================================================
5. DOMAIN: PROCUREMENT MANAGER
================================================================================
Role Focus: Site Indent Verification, RFQ Floating, Vendor Bidding Benchmarks, and Purchase Orders.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) PURCHASE ORDER (PO) ENGINE
--------------------------------------------------------------------------------
- UI Display: Purchase Order Builder with line items: Material Name, Grade/Spec (e.g., Fe550D TMT Rebar 16mm/20mm), Quantity (42 MT), Vendor Rate (₹ 58,500/MT), Subtotal (₹ 24,57,000), GST 18% (₹ 4,42,260), Total Value (₹ 28,99,260), Payment Terms (30 Days Credit), Delivery Site Address.
- User Action: Click "Authorize & Issue PO" -> Generates digital PDF PO with unique serial #PO-2026-0042.
- How the data comes here:
  1. Originating Role: Site Supervisor raises Material Requisition Indent -> QS checks BOQ limit balance.
  2. Database Table: `purchase_orders`, `po_line_items`.
  3. Trigger & API: `POST /api/procurement-manager/po/create`.
  4. Downstream Effect: Dispatches PO notification to Vendor Portal and alerts Store Manager of scheduled shipment.


================================================================================
6. DOMAIN: STORE MANAGER & WEIGHBRIDGE
================================================================================
Role Focus: Physical Stock Ledger, Weighbridge Gross/Tare Logging, GRN Generation, and MTC Verification.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) GOODS RECEIPT NOTE (GRN) & WEIGHBRIDGE LOGGING
--------------------------------------------------------------------------------
- UI Display: Inbound Delivery Gate Entry Form:
  * Trailer Vehicle No (e.g. TN-04-AX-5892), Delivery Challan No, Gross Weight (58,420 kg), Tare Weight (16,420 kg), Net Weight Received (42,000 kg / 42.0 MT).
  * Checkbox: "Mill Test Certificate (MTC) Heat #TH-9482 verified and attached".
- User Action: Click "Accept Shipment & Generate GRN-2026-0189".
- How the data comes here:
  1. Originating Role: Weighbridge operator and Store Manager inspect physical rebar bundle tags.
  2. Database Table: `grn_receipts`, `delivery_challans`, `stock_ledger`.
  3. Trigger & API: `POST /api/store-manager/grn/receive`.
  4. Downstream Effect: Automatically increments digital stock by +42.0 MT and transmits GRN to Finance & Accounts for 3-way matching.


================================================================================
7. DOMAIN: SITE SUPERVISOR & CONSTRUCTION MANAGER
================================================================================
Role Focus: Daily Site Reports (DSR), Live Field Photos, AI Vision Safety Audits, and Machinery Running Logs.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) DAILY SITE REPORTS (DSR)
--------------------------------------------------------------------------------
- UI Display: Comprehensive shift submission screen:
  * Shift: Day Shift (08:00 - 18:00) | Weather: Clear, 32°C
  * Concrete Poured: 320 cum (4th Floor Slab Typical)
  * Shuttering Stripped: 450 sqm (3rd Floor Columns)
  * Rebar Tied: 28.5 MT (Tower A Beam Grids)
  * Major Obstacles: 1 hour power dip (switched to standby 500kVA DG)
- User Action: Click "Submit Daily Site Report".
- How the data comes here:
  1. Originating Role: Site Supervisor inputs physical site shift measurements.
  2. Database Table: `daily_site_reports`, `shift_logs`.
  3. Trigger & API: `POST /api/site/daily-reports`.
  4. Downstream Effect: Feeds real-time progress to Project Manager Command Center and updates client milestone tracking.


================================================================================
8. DOMAIN: SENIOR SITE ENGINEER
================================================================================
Role Focus: Good For Construction (GFC) CAD Blueprints, Pour Cards, and Slump Testing Logs.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) CONCRETE POUR CARD & SLUMP TESTING LOG
--------------------------------------------------------------------------------
- UI Display: Transit Mixer discharge testing screen:
  * Pour Location: Tower B - 6th Floor Slab Pour #04
  * RMC Batching Ticket #RMC-9842 | Mix Grade: M35 Grade Pumpable
  * Measured Slump: 135 mm (Specified Limit: 120 - 150 mm) | Status: Passed
  * Water-Cement Ratio: 0.42 | Admixture Dosage: 2.2 L/cum
- User Action: Click "Sign & Release Pour Card for Discharge".
- How the data comes here:
  1. Originating Role: Senior Site Engineer tests concrete sample directly from transit mixer chute.
  2. Database Table: `slump_tests`, `concrete_pour_cards`.
  3. Trigger & API: `POST /api/senior-site-engineer/slump-tests`.
  4. Downstream Effect: Authorizes concrete pump discharge; notifies QA/QC Engineer to cast 150x150x150mm test cubes.


================================================================================
9. DOMAIN: QA/QC ENGINEER
================================================================================
Role Focus: Quality Checklists, 7/28-Day Concrete Cube Break Tests, and Non-Conformity Reports (NCR).

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) CONCRETE CUBE TESTING REGISTER (IS 456 COMPLIANCE)
--------------------------------------------------------------------------------
- UI Display: Concrete test cube break log:
  * Sample ID: CUBE-2026-M35-084
  * 7-Day Break Strength: 24.8 MPa (Target: > 23.0 MPa - 67% of 28-day) | Status: Passed
  * 28-Day Break Strength: 38.4 MPa (Specified Grade: M35 = 35.0 MPa) | Status: Passed (+9.7% overstrength)
  * Testing Lab: NABL-Accredited Civil Testing Laboratory Cert #NABL-CT-2026-489
- User Action: Click "Record Certified Test Result".
- How the data comes here:
  1. Originating Role: QA/QC Engineer breaks concrete cubes in calibrated compression testing machine (CTM).
  2. Database Table: `concrete_cube_tests` (`id`, `grade`, `break_days`, `strength_mpa`, `result`).
  3. Trigger & API: `POST /api/qa-qc-engineer/cube-tests`.
  4. Downstream Effect: Closes inspection checklist; updates Task #3 on Project Manager ledger as "Passed".

--------------------------------------------------------------------------------
SUBDOMAIN: 2.) NON-CONFORMITY REPORTS (NCR)
--------------------------------------------------------------------------------
- UI Display: NCR logging and rectification desk:
  * e.g., NCR #NCR-2026-018: Honeycombing observed on Column C14 (Grid D-4) due to inadequate needle vibrator compaction.
  * Mandatory Rectification: Chip loose aggregate, clean with wire brush, apply bonding agent (Nitobond EP), patch with high-strength non-shrink micro-concrete (Rendroc RG).
- User Action: Inspect site repair -> Click "Verify Rectification & Sign-off NCR Closure".
- How the data comes here:
  1. Originating Role: QA/QC Engineer during post-pour stripping inspection.
  2. Database Table: `ncr_records`, `corrective_actions`.
  3. Trigger & API: `PUT /api/qa-qc-engineer/ncr/{id}/close`.
  4. Downstream Effect: Automatically removes payment hold on the subcontractor's monthly progress bill.


================================================================================
10. DOMAIN: SUBCONTRACTOR PORTAL
================================================================================
Role Focus: Digital Measurement Book Entry, RA Claim Submissions, and Retention Releases.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) PROGRESS BILLING CLAIMS PORTAL
--------------------------------------------------------------------------------
- UI Display: Running Account (RA) Claim Submission Form:
  * Contract Agreement: Trade Package #SC-CONC-02 (Voltech MEP / Concrete Specialist)
  * Gross Work Executed MTD: ₹ 45,00,000 (Certified MB Entry #104 attached)
  * Less 5% Retention Deduction: - ₹ 2,25,000 (Held until Defect Liability Period)
  * Less Plant Diesel / Steel Debits: - ₹ 75,000
  * Net Amount Claimed: ₹ 42,00,000
- User Action: Click "Submit Progress Claim #SC-104 for Certification".
- How the data comes here:
  1. Originating Role: Subcontractor Billing Engineer.
  2. Database Table: `subcontractor_claims`, `claim_items`.
  3. Trigger & API: `POST /api/subcontractor/claims/submit`.
  4. Downstream Effect: Routes claim to QS Meenakshi and Project Manager for approval.


================================================================================
11. DOMAIN: FINANCE & ACCOUNTS / FINANCE DIRECTOR
================================================================================
Role Focus: 3-Way Invoice Matching, Project Cost Centers, GST/TDS Compliance, and NEFT/RTGS Disbursals.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) 3-WAY INVOICE MATCHING & ACCOUNTS PAYABLE
--------------------------------------------------------------------------------
- UI Display: Automated 3-way match audit reconciliation desk:
  * Document 1: Purchase Order #PO-2026-0042 (42 MT Fe550D TMT Rebar @ ₹ 58,500/MT = ₹ 24,57,000 + GST)
  * Document 2: Weighbridge GRN #GRN-2026-0189 (42.0 MT physically received and verified)
  * Document 3: Vendor Tax Invoice #INV-TAT-9482 (42 MT billed @ ₹ 58,500/MT + 18% GST = ₹ 28,99,260)
  * Statutory TDS Deduction: Section 194C (2% on basic ₹ 24,57,000) = - ₹ 49,140
  * Net Payable Amount: ₹ 28,50,120
- User Action: Click "Authorize Payment Voucher & Schedule RTGS Disbursal".
- How the data comes here:
  1. Originating Role: Accounts Payable Officer matches ERP digital records.
  2. Database Table: `accounts_payable`, `payment_vouchers`, `tax_deductions`.
  3. Trigger & API: `POST /api/finance-accounts/vouchers/disburse`.
  4. Downstream Effect: Dispatches bank payment instruction and generates TDS withholding certificate for Vendor.


================================================================================
12. DOMAIN: WORKFORCE MANAGER & HR MANAGER
================================================================================
Role Focus: Biometric Muster, Gang Mobilization, Safety Induction Passports, and Productivity Indices.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) BIOMETRIC ATTENDANCE MUSTER ROLLS
--------------------------------------------------------------------------------
- UI Display: Real-time turnstile clock-in ledger across all sites:
  * Permanent Staff Present: 1,240 / 1,280 (96.8% attendance)
  * Labor Gang Turnout: 15,000 / 15,200 (98.6% mobilization)
  * Overtime (OT) Logged: 1,840 man-hours
- User Action: Click "Sync Daily Biometric Muster to Payroll Ledger".
- How the data comes here:
  1. Originating Role: Automated biometric turnstile facial/fingerprint scanner hardware at site access gates.
  2. Database Table: `attendance_muster`, `biometric_punches`.
  3. Trigger & API: `POST /api/workforce/biometric/sync`.
  4. Downstream Effect: Feeds Card 4 on Chairman Dashboard and validates daily labor muster invoices.


================================================================================
13. DOMAIN: COMMERCIAL SALES EXECUTIVE
================================================================================
Role Focus: Inbound CRM Lead Pipelines, Commercial Proposals, Unit Availability Matrices, and Booking Tokens.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) UNIT AVAILABILITY & FLOOR PLAN MATRIX
--------------------------------------------------------------------------------
- UI Display: Interactive tower floor plan grid:
  * Tower A - 8th Floor: Unit 801 (3BHK 1,850 sqft - Available, Green), Unit 802 (3BHK - Booked, Red), Unit 803 (2BHK - Blocked, Yellow).
- User Action: Click Unit 801 -> Click "Create Commercial Proposal".
- How the data comes here:
  1. Originating Role: Project Director provisions unit inventory master.
  2. Database Table: `property_units`, `unit_bookings`.
  3. Trigger & API: `GET /api/sales/inventory/grid`.
  4. Downstream Effect: Locks selected unit inventory for 48 hours upon receipt of initial booking advance token (₹ 5,00,000).


================================================================================
14. DOMAIN: MARKETING MANAGER & DIGITAL MARKETING TL / EXEC
================================================================================
Role Focus: Ad Spend Allocation, CPL/ROAS Analytics, Content Scheduling, and Webhook Lead Ingestion.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) AUTOMATED CRM LEAD INGESTION (WEBHOOK ENGINE)
--------------------------------------------------------------------------------
- UI Display: Inbound real-time lead queue parsing webhooks from Meta (Facebook/Instagram Lead Ads) and Google Search Ads.
- User Action: System automatically ingests prospect name, phone, email, project preference, and budget range -> instantly assigns to active Sales Executive.
- How the data comes here:
  1. Originating Role: External ad platform webhook triggers on ad form submission.
  2. Database Table: `sales_leads`, `webhook_payload_logs`.
  3. Trigger & API: `POST /api/webhooks/leads/ingest`.
  4. Downstream Effect: Pushes mobile notification to Sales Executive within 5 seconds for immediate customer call back.


================================================================================
15. DOMAIN: CLIENT & PROPERTY BUYER PORTAL
================================================================================
Role Focus: Unit Construction Milestones, Verified Photo Stream, Demand Notices, 3D Models, and DLP Snag Tickets.

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) UNIT CONSTRUCTION MILESTONE TRACKER
--------------------------------------------------------------------------------
- UI Display: Customer-facing progress dashboard:
  * Unit A-801 (3BHK Luxury Tower A)
  * Overall Construction Milestone: 62% Completed
  * Foundation: 100% Completed
  * 8th Floor Slab Casting: 100% Completed
  * Internal Brickwork & Conduit: In Progress (75%)
  * Plastering, Flooring & Woodwork: Upcoming
- User Action: Click "View Verified Job-Site Photos" to view date-stamped structural photos of their exact unit.
- How the data comes here:
  1. Originating Role: Senior Site Engineer pour card sign-off and DSR milestone submissions.
  2. Database Table: `client_units`, `milestones`, `site_photos`.
  3. Trigger & API: `GET /api/client-portal/dashboard/org/{orgId}`.
  4. Downstream Effect: Generates RERA-compliant stage demand notice for next 10% installment payment.


================================================================================
16. DOMAIN: VENDOR / SUPPLIER PORTAL
================================================================================
Role Focus: RFQ Quotation Bids, PO Awards, Delivery Staging, and Mill Test Certificates (MTC).

--------------------------------------------------------------------------------
SUBDOMAIN: 1.) RFQ QUOTATION BIDDING & PO ACKNOWLEDGMENT
--------------------------------------------------------------------------------
- UI Display: Supplier bidding desk:
  * RFQ #RFQ-2026-STEEL-09: 42 MT Fe550D TMT Rebar delivery to Chennai OMR site.
  * Supplier Rate Input: ₹ 58,500 / MT (Includes freight & transit insurance).
- User Action: Click "Submit Commercial Bid" -> Upon award, click "Acknowledge PO-2026-0042 & Upload Mill Test Certificate (MTC)".
- How the data comes here:
  1. Originating Role: Procurement Manager floats RFQ to empaneled steel vendors.
  2. Database Table: `rfq_requests`, `vendor_bids`, `purchase_orders`.
  3. Trigger & API: `POST /api/vendor-portal/quotes/submit`.
  4. Downstream Effect: Transmits dispatch notice to Store Manager and unlocks weighbridge gate pass entry.

================================================================================
END OF COMPLETE ROLE-BASED TEXT WORKFLOW SPECIFICATION
================================================================================
"""

def main():
    # 1. Write Markdown Specification in workspace root
    md_path = os.path.join(BASE_DIR, "BuildCon_ERP_Complete_Text_Workflow_Specification.md")
    with open(md_path, "w", encoding="utf-8") as f:
        f.write(doc_text)
    print(f"Successfully written Markdown: {md_path} ({len(doc_text)} chars)")

    # 2. Write Plain Text Specification
    txt_path = os.path.join(BASE_DIR, "BuildCon_ERP_Complete_Text_Workflow_Specification.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(doc_text)
    print(f"Successfully written Plain Text: {txt_path} ({len(doc_text)} chars)")

    # 3. Write in public folder for direct browser download
    os.makedirs(PUBLIC_DIR, exist_ok=True)
    pub_md = os.path.join(PUBLIC_DIR, "BuildCon_ERP_Complete_Text_Workflow_Specification.md")
    with open(pub_md, "w", encoding="utf-8") as f:
        f.write(doc_text)
    print(f"Successfully copied to Public: {pub_md}")

    # 4. Write to Brain Artifact directory
    artifact_md = os.path.join(ARTIFACT_DIR, "BuildCon_ERP_Complete_Text_Workflow_Specification.md")
    with open(artifact_md, "w", encoding="utf-8") as f:
        f.write(doc_text)
    print(f"Successfully copied to Artifacts: {artifact_md}")

if __name__ == "__main__":
    main()
