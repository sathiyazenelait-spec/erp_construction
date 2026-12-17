export const ERP_ROLE_FEATURES_MAP: Record<string, string[]> = {
  "Chairman": [
    "Executive Summary Dashboard",
    "Board Approvals (3D Models & CapEx)",
    "Financial Command Center",
    "Company Portfolio",
    "Sales & Opportunities",
    "Client Directory 360°",
    "Workforce Analysis",
    "Safety Center",
    "Strategic Planning (SWOT)",
    "Investment Tracker",
    "Board Reports",
    "AI Executive Assistant",
    "Organization Settings & Logo",
    "Password Reset Approvals",
  ],
  "Managing Director": [
    "MD Executive Command",
    "Projects Overview",
    "Departments & Resources",
    "Financial & Sales Oversight",
    "Risk & Safety Audits",
    "Procurement Oversight",
  ],
  "Project Director": [
    "Portfolio Command",
    "Budget Control",
    "Delay & Risk Analysis",
    "Site Monitoring",
  ],
  "Business Development Director": [
    "BD Overview",
    "Leads Management",
    "Opportunities",
    "Clients & CRM",
    "Marketing Analytics",
    "Sales Pipeline",
    "Proposals",
    "Tenders & Procurement",
    "Competitor Analysis",
    "Targets & Incentives",
    "Team Performance",
    "AI Assistant",
  ],
  "Finance Director": [
    "Financial Command",
    "CapEx & Payment Approvals",
    "Budget Variance",
    "Receivable Aging & Cash Flow",
  ],
  "Construction Manager": [
    "Site Monitoring (Live)",
    "Daily Site Reports (DSR)",
    "Delay Management & AI Risk",
    "Equipment Monitoring",
    "Procurement & Workforce",
  ],
  "Project Manager": [
    "Project WBS & Gantt",
    "Milestones & Tasks",
    "Project Launch Directives",
    "Project Alerts",
    "AI Estimation Report",
  ],
  "Quantity Surveyor": [
    "BoQ Management",
    "Progress Claim Certification",
    "Variation Orders",
    "Material Reconciliation",
  ],
  "Procurement Manager": [
    "Material Requisitions & RFQs",
    "Vendor Quote Comparison",
    "Purchase Orders (PO)",
    "Vendor Directory",
  ],
  "Finance & Accounts": [
    "AP / AR Ledger",
    "3-Way Invoice Matching",
    "Client Milestone Billing",
    "GST / TDS & Payouts",
  ],
  "Site Management": [
    "Active Site Logs Diary",
    "Daily Safety Checklists",
    "Incident & Hindrance Logs",
  ],
  "Workforce Manager": [
    "Registered Workers Directory",
    "Daily Headcount Audits",
    "Weekly Attendance Analytics",
  ],
  "Subcontractor": [
    "Scope Progress Tracker",
    "Progress Claims Logs",
    "Daily Crew Headcount Logs",
  ],
  "Senior Site Engineer": [
    "Daily Progress Reports (DPR)",
    "Drawings & Blueprints",
    "Material Indents & RFIs",
  ],
  "Digital Marketing TL": [
    "Multi-Channel Campaigns",
    "Ad Spend & CPL Analytics",
    "Creative Approvals & Lead Routing",
  ],
  "Digital Marketing Executive": [
    "Assigned Campaign Tasks",
    "Daily Lead & Metric Logger",
    "Creative Asset Submission",
  ],
  "Sales Executive": [
    "Lead Inbox & Follow-ups",
    "Site Visit Scheduler",
    "Deal Pipeline & Quotations",
    "Commission Tracker",
  ],
  "Marketing Manager": [
    "Omni-Channel Budgets",
    "Campaign Portfolio",
    "MQL-to-SQL Funnel",
  ],
  "HR Manager": [
    "Staff Directory & Onboarding",
    "Attendance & Leave",
    "Payroll & Appraisals",
    "Statutory Compliance",
  ],
  "QA/QC Engineer": [
    "Concrete Cube Strength Tests",
    "Non-Conformance Reports (NCR)",
    "Stage-Wise Quality Checklists",
  ],
  "Store Manager": [
    "Goods Receipt Notes (GRN)",
    "Site Inventory Ledger",
    "Inter-Site Stock Transfers",
  ],
  "Client Portal": [
    "Live Site Photo Stream",
    "Agreement Payment Schedule",
    "Snagging & Maintenance Tickets",
  ],
  "Vendor Portal": [
    "RFQ Quotation Bids",
    "Active Purchase Orders",
    "Settlement & Payment Pipeline",
  ],
  "Admin": [
    "Admin Overview",
    "Subscription & Upgrade",
    "Client Appointments",
    "Site Management",
    "Labour Attendance",
    "Complaint & Feedback",
  ],
};

export const ERP_ROLES_CATALOG: string[] = Object.keys(ERP_ROLE_FEATURES_MAP);

export const ERP_FEATURES_CATALOG: string[] = [
  "Executive Summary & Board Approvals",
  "Project Management & Gantt Milestones",
  "Site Management & Daily Site Reports (DSR)",
  "Quantity Surveying, BoQ & Progress Claims",
  "Procurement, Vendors & Store Inventory (GRN)",
  "Finance, Accounts & GST/TDS Billing",
  "QA/QC Concrete Cube Testing & NCRs",
  "HR, Attendance & Workforce Headcount",
  "Sales CRM, Leads & Digital Marketing",
  "Client Portal & 3D Blueprints Studio",
  "AI Executive Assistant & Predictive Delays",
  "Compliance, Meetings & Audit Logs",
];

export function buildAllRoleFeatureKeys(): string[] {
  const keys: string[] = [];
  for (const [role, feats] of Object.entries(ERP_ROLE_FEATURES_MAP)) {
    for (const f of feats) {
      keys.push(`${role}::${f}`);
    }
  }
  return keys;
}
