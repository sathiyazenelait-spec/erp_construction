"use client";
import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";

export type AppLanguage = "en" | "ta";

const LANG_KEY = "buildcon_language";
const ORG_UNLOCKED_KEY = "buildcon_org_unlocked";
const TA_CACHE_KEY = "buildcon_ta_cache_v1";

const runtimeTaCache: Record<string, string> = {};
let runtimeCacheLoaded = false;

function loadRuntimeTaCache() {
  if (runtimeCacheLoaded || typeof window === "undefined") return;
  runtimeCacheLoaded = true;
  try {
    const raw = localStorage.getItem(TA_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        Object.assign(runtimeTaCache, parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
}

function saveRuntimeTaCache(entries: Record<string, string>) {
  if (typeof window === "undefined") return;
  Object.assign(runtimeTaCache, entries);
  try {
    localStorage.setItem(TA_CACHE_KEY, JSON.stringify(runtimeTaCache));
  } catch {
    // ignore quota errors
  }
}

const SKIP_DYNAMIC_EXACT = new Set([
  "MySQL",
  "ERP",
  "AI",
  "API",
  "SQL",
  "BOQ",
  "NCR",
  "MEP",
  "RCC",
  "PPE",
  "LTI",
  "MTD",
  "YTD",
  "ROI",
  "KPI",
  "GST",
  "TDS",
  "DLP",
  "EBITDA",
  "QA/QC",
  "HSE",
  "EHS",
  "BIM",
  "CAD",
  "PO",
  "GRN",
  "RFQ",
  "CEO",
  "MD",
  "HR",
  "PM",
  "QS",
]);

const KNOWN_ORG_NAMES = new Set([
  "buildwell constructions ltd",
  "buildwell",
  "vender structural",
  "zenelait infotech",
  "zenelait erp",
  "buildcon constructions",
  "global builders ltd",
  "buildcon erp",
]);

function isOrganizationName(raw: string): boolean {
  const s = raw.trim().toLowerCase();
  if (!s) return false;
  if (KNOWN_ORG_NAMES.has(s)) return true;
  if (typeof window !== "undefined") {
    const selectedOrg = (localStorage.getItem("selected_login_org") || "").trim().toLowerCase();
    if (selectedOrg) {
      if (s === selectedOrg) return true;
      const parts = selectedOrg.split(/\s+/).filter(Boolean);
      if (parts.length > 1) {
        if (s === parts[0] || s === parts.slice(1).join(" ")) return true;
      }
    }
  }
  return false;
}

function shouldQueueForDynamicTranslation(raw: string): boolean {
  const s = raw.trim();
  if (!s || s.length < 2 || s.length > 1000) return false;
  if (isOrganizationName(s)) return false;
  if (SKIP_DYNAMIC_EXACT.has(s)) return false;
  if (/[\u0B80-\u0BFF]/.test(s)) return false;
  if (!/[A-Za-z]{2,}/.test(s)) return false;
  if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(s)) return false;
  if (/^(https?:\/\/|\/api\/)/i.test(s)) return false;
  // Skip technical IDs/codes containing digits or underscores (e.g. CT-801, PO-104, API_KEY), but NOT plain ALL-CAPS words like STATUS or BUDGET
  if (/^(?=.*\d)[A-Z0-9_/-]{2,14}$/.test(s) || /^[A-Z]+_[A-Z0-9_]+$/.test(s)) return false;
  if (/^[₹$€£]?\s*[\d,.]+\s*(%|L|K|M|B)?$/i.test(s)) return false;
  return true;
}

/**
 * Complete English -> Tamil dictionary for BuildCon ERP across all 24 roles:
 * sidebars, card headers, KPIs, charts, buttons, tables, modals, and login portals.
 */
export const EN_TO_TA: Record<string, string> = {
  // Language & Settings
  "Language": "மொழி",
  "Language Settings": "மொழி அமைப்புகள்",
  "Language Setting": "மொழி அமைப்பு",
  "Select Language": "மொழியைத் தேர்ந்தெடுக்கவும்",
  "English": "ஆங்கிலம் (English)",
  "Tamil": "தமிழ்",
  "Settings": "அமைப்புகள்",
  "SETTINGS": "அமைப்புகள்",
  "System Settings": "கணினி அமைப்புகள்",
  "Profile Settings": "சுயவிவர அமைப்புகள்",
  "Global Settings": "உலகளாவிய அமைப்புகள்",
  "Profile Information": "சுயவிவரத் தகவல்",
  "Dashboard Profile & Configurations": "டாஷ்போர்டு சுயவிவரம் மற்றும் கட்டமைப்புகள்",
  "Manage your profile, system settings, KPI metric overrides, and integrations": "உங்கள் சுயவிவரம், கணினி அமைப்புகள், KPI அளவீடுகள் மற்றும் ஒருங்கிணைப்புகளை நிர்வகிக்கவும்",
  "Save": "சேமி",
  "Save Changes": "மாற்றங்களைச் சேமி",
  "Save Preferences": "விருப்பங்களைச் சேமி",
  "Save to Database": "தரவுத்தளத்தில் சேமி",
  "Save to MySQL": "MySQL-இல் சேமி",
  "Submit to MySQL": "MySQL-இல் சமர்ப்பி",
  "Cancel": "ரத்து செய்",
  "Close": "மூடு",
  "Submit": "சமர்ப்பி",
  "Create": "உருவாக்கு",
  "Update": "புதுப்பி",
  "Delete": "நீக்கு",
  "Edit": "திருத்து",
  "Add": "சேர்",
  "Approve": "ஒப்புதல் அளி",
  "Reject": "நிராகரி",
  "Approved": "ஒப்புதல் அளிக்கப்பட்டது",
  "Rejected": "நிராகரிக்கப்பட்டது",
  "Pending": "நிலுவையில்",
  "Completed": "முடிந்தது",
  "In Progress": "நடைபெறுகிறது",
  "In-Progress": "நடைபெறுகிறது",
  "Active": "செயலில்",
  "Inactive": "செயலற்றது",
  "Delayed": "தாமதம்",
  "Planning": "திட்டமிடல்",
  "On Track": "சரியான பாதையில்",
  "On Schedule": "அட்டவணைப்படி",
  "Behind": "பின்தங்கியுள்ளது",
  "Critical": "அவசரம்",
  "Critical Low": "மிகக் குறைவு",
  "Healthy": "ஆரோக்கியமானது",
  "Adequate": "போதுமானது",
  "Optimal": "சிறந்தது",
  "Safe": "பாதுகாப்பானது",
  "Warning": "எச்சரிக்கை",
  "Excellent": "சிறப்பு",
  "Good": "நன்று",
  "Attention": "கவனம் தேவை",
  "Passed": "தேர்ச்சி",
  "Pass": "தேர்ச்சி",
  "Fail": "தோல்வி",
  "Failed": "தோல்வி",
  "Verified": "சரிபார்க்கப்பட்டது",
  "Open": "திறந்துள்ளது",
  "Closed": "மூடப்பட்டது",
  "Draft": "வரைவு",
  "Issued": "வெளியிடப்பட்டது",
  "Filed": "தாக்கல் செய்யப்பட்டது",
  "Under Review": "பரிசீலனையில்",
  "Overdue": "காலாவதியானது",
  "Paid": "செலுத்தப்பட்டது",
  "Unpaid": "செலுத்தப்படாதது",
  "Won": "வெற்றி",
  "High": "உயர்",
  "Medium": "நடுத்தர",
  "Low": "குறைவு",
  "LOW": "குறைவு",
  "HIGH": "உயர்",
  "CRITICAL": "அவசரம்",
  "New": "புதியது",
  "Working": "செயலில்",
  "Qualified": "தகுதியானது",
  "Maintenance": "பராமரிப்பு",
  "Operational": "செயல்பாட்டில்",
  "Idle": "செயலற்ற நிலை",
  "Breakdown": "பழுது",
  "resolved": "தீர்க்கப்பட்டது",

  // Common Buttons, Header & TopBar
  "Quick Action": "விரைவு நடவடிக்கை",
  "BUILDING BETTER TOMORROW": "நாளைய சிறந்த கட்டுமானம்",
  "LIVE DB SYNCED": "நேரலை DB இணைக்கப்பட்டது",
  "Search": "தேடு",
  "Filter": "வடிகட்டு",
  "Filter Sites": "தளங்களை வடிகட்டு",
  "All": "அனைத்தும்",
  "All Projects": "அனைத்து திட்டங்கள்",
  "View": "காண்க",
  "View Details": "விவரங்களைக் காண்க",
  "Detailed View": "விரிவான காட்சி",
  "View All": "அனைத்தையும் காண்க",
  "Click to View All": "அனைத்தையும் காண கிளிக் செய்க",
  "View Dossier": "ஆவணத்தைக் காண்க",
  "Inspect": "ஆய்வு செய்",
  "Click to Inspect": "ஆய்வு செய்ய கிளிக் செய்க",
  "Click for Audit Dossier": "தணிக்கை ஆவணத்திற்கு கிளிக் செய்க",
  "Inspect Dossier": "ஆவணத்தை ஆய்வு செய்",
  "Dossier": "ஆவணம்",
  "Audit": "தணிக்கை",
  "Download": "பதிவிறக்கம்",
  "Export": "ஏற்றுமதி",
  "Refresh": "புதுப்பி",
  "Retry": "மீண்டும் முயற்சி",
  "Try Again": "மீண்டும் முயற்சி செய்க",
  "Sign out": "வெளியேறு",
  "Sign Out": "வெளியேறு",
  "Logout": "வெளியேறு",
  "Login": "உள்நுழை",
  "Sign In": "உள்நுழைக",
  "Sign in": "உள்நுழைக",
  "Status": "நிலை",
  "Action": "நடவடிக்கை",
  "Actions": "நடவடிக்கைகள்",
  "Location": "இடம்",
  "Site Location": "தள இடம்",
  "Target Location": "இலக்கு இடம்",
  "Project Name": "திட்டத்தின் பெயர்",
  "Project Type": "திட்ட வகை",
  "Name": "பெயர்",
  "Full Name": "முழுப் பெயர்",
  "Email": "மின்னஞ்சல்",
  "Email Address": "மின்னஞ்சல் முகவரி",
  "Corporate Email": "நிறுவன மின்னஞ்சல்",
  "Phone": "தொலைபேசி",
  "Phone Number": "தொலைபேசி எண்",
  "Password": "கடவுச்சொல்",
  "Avatar Initials": "சுருக்க எழுத்துக்கள்",
  "Category": "வகை",
  "Type": "வகை",
  "Role": "பதவி",
  "Department": "துறை",
  "Department Name": "துறைப் பெயர்",
  "Job Designation": "பதவிப் பெயர்",
  "Priority": "முன்னுரிமை",
  "Amount": "தொகை",
  "Amount (in ₹)": "தொகை (₹-இல்)",
  "Date": "தேதி",
  "Due Date": "கடைசித் தேதி",
  "Start Date": "தொடக்கத் தேதி",
  "Audit Date": "தணிக்கை தேதி",
  "Period": "கால அளவு",
  "Title": "தலைப்பு",
  "Description": "விளக்கம்",
  "Variance": "வேறுபாடு",
  "Unit": "அலகு",
  "Source": "ஆதாரம்",
  "Channel": "தளம்",
  "Platform": "தளம்",
  "Client Name": "வாடிக்கையாளர் பெயர்",
  "Contact Person": "தொடர்பு நபர்",
  "Organization Name": "நிறுவனத்தின் பெயர்",
  "Live from MySQL database": "MySQL தரவுத்தளத்திலிருந்து நேரலை",
  "Live MySQL": "நேரலை MySQL",
  "Dynamic with MySQL": "MySQL உடன் நேரலை",
  "Assigned To": "ஒதுக்கப்பட்டது",
  "Review Status": "மதிப்பாய்வு நிலை",
  "Delay Reason": "தாமதக் காரணம்",
  "Payment Status": "கட்டண நிலை",
  "Contract Status": "ஒப்பந்த நிலை",
  "Expected Close": "எதிர்பார்க்கப்படும் முடிவு",

  // Organization & Login Portals
  "Select Your Sign In Portal": "உங்கள் உள்நுழைவு தளத்தைத் தேர்ந்தெடுக்கவும்",
  "Authentication Gate Unlocked": "அங்கீகார வாயில் திறக்கப்பட்டது",
  "Active Organization": "செயலில் உள்ள நிறுவனம்",
  "Back to Organization Login": "நிறுவன உள்நுழைவுக்குத் திரும்பு",
  "Back to Organization Login (Logout Org)": "நிறுவன உள்நுழைவுக்குத் திரும்பு (நிறுவன வெளியேற்றம்)",
  "Back to Home": "முகப்புக்குத் திரும்பு",
  "Lock Portals": "தளங்களைப் பூட்டு",
  "Chairman Portal": "தலைவர் தளம்",
  "Directors Portal": "இயக்குநர்கள் தளம்",
  "Management & Operations": "மேலாண்மை மற்றும் செயல்பாடுகள்",
  "Management & Operations Portal": "மேலாண்மை மற்றும் செயல்பாட்டுத் தளம்",
  "Super Admin Portal": "சூப்பர் நிர்வாகி தளம்",
  "Allowed Roles": "அனுமதிக்கப்பட்ட பதவிகள்",
  "Username or Email": "பயனர்பெயர் அல்லது மின்னஞ்சல்",
  "Forgot Password?": "கடவுச்சொல் மறந்துவிட்டதா?",
  "Select Role": "பதவியைத் தேர்ந்தெடுக்கவும்",
  "Select Role Group": "பதவிக் குழுவைத் தேர்ந்தெடுக்கவும்",
  "Verify & Enter Portals": "சரிபார்த்து தளங்களில் நுழையவும்",
  "Centralized Manager Login": "மையப்படுத்தப்பட்ட மேலாளர் உள்நுழைவு",
  "Teams & Staff Sign in": "குழுக்கள் மற்றும் பணியாளர் உள்நுழைவு",
  "Logging in to": "உள்நுழையும் நிறுவனம்",
  "Directors Sign In": "இயக்குநர்கள் உள்நுழைவு",
  "Directors Sign in": "இயக்குநர்கள் உள்நுழைவு",
  "Chairman Sign In": "தலைவர் உள்நுழைவு",
  "Chairman Sign in": "தலைவர் உள்நுழைவு",
  "Sign in as Chairman": "தலைவராக உள்நுழைக",
  "Sign in as Admin": "நிர்வாகியாக உள்நுழைக",
  "Super Admin Login": "சூப்பர் நிர்வாகி உள்நுழைவு",
  "Enter platform owner credentials.": "தள உரிமையாளர் சான்றுகளை உள்ளிடவும்.",
  "Restricted — Chairman / Owner access only.": "கட்டுப்படுத்தப்பட்டது — தலைவர் / உரிமையாளர் அணுகல் மட்டும்.",
  "Growth": "வளர்ச்சி (Growth)",
  "Premium": "பிரீமியம் (Premium)",
  "Enterprise": "என்டர்பிரைஸ் (Enterprise)",
  "Standard Credentials": "நிலையான உள்நுழைவு விவரங்கள்",
  "Director?": "இயக்குநரா?",
  "Chairman?": "தலைவரா?",
  "Board Member?": "வாரிய உறுப்பினரா?",
  "Use directors portal": "இயக்குநர்கள் தளத்தைப் பயன்படுத்தவும்",
  "Use chairman portal": "தலைவர் தளத்தைப் பயன்படுத்தவும்",

  // Role Names (All 24)
  "Chairman": "தலைவர்",
  "Managing Director": "மேலாண்மை இயக்குநர்",
  "Project Director": "திட்ட இயக்குநர்",
  "Business Director": "வணிக இயக்குநர்",
  "Business Development Director": "வணிக மேம்பாட்டு இயக்குநர்",
  "Business Development Manager": "வணிக மேம்பாட்டு மேலாளர்",
  "Finance Director": "நிதி இயக்குநர்",
  "Project Manager": "திட்ட மேலாளர்",
  "Construction Manager": "கட்டுமான மேலாளர்",
  "Quantity Surveyor": "அளவை ஆய்வாளர் (QS)",
  "Procurement Manager": "கொள்முதல் மேலாளர்",
  "Store Manager": "கிடங்கு மேலாளர்",
  "QA/QC Engineer": "தரக் கட்டுப்பாட்டு பொறியாளர்",
  "Finance & Accounts": "நிதி மற்றும் கணக்குகள்",
  "Finance Manager": "நிதி மேலாளர்",
  "HR Manager": "மனிதவள மேலாளர்",
  "Workforce Manager": "தொழிலாளர் மேலாளர்",
  "Workforce & Labour": "தொழிலாளர் மற்றும் பணியாளர்கள்",
  "Workforce Supervisor": "தொழிலாளர் மேற்பார்வையாளர்",
  "Senior Site Engineer": "மூத்த தளப் பொறியாளர்",
  "Site Engineer": "தளப் பொறியாளர்",
  "Site Management": "தள மேலாண்மை",
  "Contractor": "ஒப்பந்ததாரர்",
  "Subcontractor": "துணை ஒப்பந்ததாரர்",
  "Labour": "தொழிலாளர்",
  "Sales Executive": "விற்பனை அதிகாரி",
  "Marketing Manager": "சந்தைப்படுத்தல் மேலாளர்",
  "Digital Marketing TL": "டிஜிட்டல் மார்க்கெட்டிங் குழுத் தலைவர்",
  "Digital Marketing Executive": "டிஜிட்டல் மார்க்கெட்டிங் அதிகாரி",
  "Client / Customer Portal": "வாடிக்கையாளர் தளம்",
  "Customer / Client Portal": "வாடிக்கையாளர் தளம்",
  "Vendor / Supplier Portal": "விற்பனையாளர் தளம்",
  "Super Admin": "சூப்பர் நிர்வாகி",

  // Chairman Dashboard & All Sidebar Labels
  "Dashboard": "டாஷ்போர்டு",
  "Overview": "கண்ணோட்டம்",
  "Executive Summary": "நிர்வாகச் சுருக்கம்",
  "EXECUTIVE SUMMARY": "நிர்வாகச் சுருக்கம்",
  "Company Portfolio": "நிறுவன திட்டத் தொகுப்பு",
  "Financial Snapshot": "நிதி சுருக்கம்",
  "Financial Command": "நிதி கட்டளை மையம்",
  "Client Directory": "வாடிக்கையாளர் பட்டியல்",
  "Client Insights": "வாடிக்கையாளர் தகவல்கள்",
  "Strategy Sandbox": "மூலோபாய சோதனைக் களம்",
  "Strategic Planning": "மூலோபாயத் திட்டமிடல்",
  "Subscription": "சந்தா",
  "Subscription Package": "சந்தா தொகுப்பு",
  "Sales & Opportunities": "விற்பனை மற்றும் வாய்ப்புகள்",
  "Workforce Analysis": "தொழிலாளர் பகுப்பாய்வு",
  "Safety Center": "பாதுகாப்பு மையம்",
  "Board Approvals": "வாரிய ஒப்புதல்கள்",
  "Board Reports": "வாரிய அறிக்கைகள்",
  "BOARD REPORTS": "வாரிய அறிக்கைகள்",
  "Investment Tracker": "முதலீட்டுக் கண்காணிப்பு",
  "Communication & Tickets": "தொடர்பு மற்றும் டிக்கெட்டுகள்",
  "Forgot Passwords": "மறந்த கடவுச்சொற்கள்",
  "Total Projects": "மொத்த திட்டங்கள்",
  "Total Budget Value": "மொத்த பட்ஜெட் மதிப்பு",
  "Claims Expense (MTD)": "கோரிக்கை செலவு (MTD)",
  "Active Staff": "செயலில் உள்ள பணியாளர்கள்",
  "Equipment Status": "உபகரண நிலை",
  "From active project profiles": "செயலில் உள்ள திட்ட சுயவிவரங்களிலிருந்து",
  "Sum of approved subcontractor claims": "ஒப்புதல் அளிக்கப்பட்ட துணை ஒப்பந்ததாரர் கோரிக்கைகள்",
  "Revenue Trend (Last 6 Months)": "வருவாய் போக்கு (கடந்த 6 மாதங்கள்)",
  "Profit Trend (Last 6 Months)": "லாப போக்கு (கடந்த 6 மாதங்கள்)",
  "Projects by Status": "நிலை வாரியான திட்டங்கள்",
  "Monthly Revenue & Profit": "மாதாந்திர வருவாய் மற்றும் லாபம்",
  "Staff & Workforce": "பணியாளர்கள் மற்றும் தொழிலாளர்கள்",
  "Project Distribution": "திட்டப் பகிர்வு",
  "Project Status": "திட்ட நிலை",
  "Quick Reports": "விரைவு அறிக்கைகள்",
  "Recent Reports": "சமீபத்திய அறிக்கைகள்",
  "Request Custom Report": "தனிப்பயன் அறிக்கை கோரு",
  "Reports Generated (YTD)": "உருவாக்கப்பட்ட அறிக்கைகள் (YTD)",
  "Project Dossiers": "திட்ட ஆவணங்கள்",
  "Board Approval Items": "வாரிய ஒப்புதல் உருப்படிகள்",
  "Last Report Generated": "கடைசி அறிக்கை தேதி",
  "Financial Summary": "நிதி சுருக்கம்",
  "Project Performance": "திட்ட செயல்திறன்",
  "Cash Flow Report": "பணப்புழக்க அறிக்கை",
  "Sales Report": "விற்பனை அறிக்கை",
  "Workforce Analytics": "தொழிலாளர் பகுப்பாய்வு",
  "Safety Report": "பாதுகாப்பு அறிக்கை",

  // MD & Project Director & Business Director Sidebars + Cards
  "Executive Command": "நிர்வாகக் கட்டளை",
  "Department Performance": "துறை செயல்திறன்",
  "Projects Command Center": "திட்டக் கட்டளை மையம்",
  "Financial Overview": "நிதி கண்ணோட்டம்",
  "Sales & Business Pipeline": "விற்பனை மற்றும் வணிக நிலைவரிசை",
  "Client Management": "வாடிக்கையாளர் மேலாண்மை",
  "Resource Management": "வள மேலாண்மை",
  "Procurement Overview": "கொள்முதல் கண்ணோட்டம்",
  "Safety & Compliance": "பாதுகாப்பு மற்றும் இணக்கம்",
  "Risk Management": "ஆபத்து மேலாண்மை",
  "Approvals Center": "ஒப்புதல் மையம்",
  "Reports Center": "அறிக்கைகள் மையம்",
  "Portfolio Overview": "திட்டத் தொகுப்பு கண்ணோட்டம்",
  "Project Monitoring": "திட்டக் கண்காணிப்பு",
  "Milestone Tracker": "மைல்கல் கண்காணிப்பான்",
  "PM Performance": "PM செயல்திறன்",
  "Budget Monitoring": "பட்ஜெட் கண்காணிப்பு",
  "Budget Control": "பட்ஜெட் கட்டுப்பாடு",
  "Resource Allocation": "வள ஒதுக்கீடு",
  "Engineering Insights": "பொறியியல் தகவல்கள்",
  "Procurement Tracking": "கொள்முதல் கண்காணிப்பு",
  "Procurement Pipeline": "கொள்முதல் நிலைவரிசை",
  "Quality Center": "தர மையம்",
  "Quality Inspections": "தர ஆய்வுகள்",
  "Safety Monitoring": "பாதுகாப்பு கண்காணிப்பு",
  "Safety Metrics": "பாதுகாப்பு அளவீடுகள்",
  "Risk Center": "ஆபத்து மேலாண்மை மையம்",
  "Delay Management": "தாமத மேலாண்மை",
  "Change Orders": "மாற்ற ஆணைகள்",
  "Reports & Analytics": "அறிக்கைகள் மற்றும் பகுப்பாய்வு",
  "Leads Management": "லீட் மேலாண்மை",
  "Opportunities": "வாய்ப்புகள்",
  "Tenders": "டெண்டர்கள்",
  "Clients & CRM": "வாடிக்கையாளர்கள் & CRM",
  "Marketing Analytics": "சந்தைப்படுத்தல் பகுப்பாய்வு",
  "Proposals": "திட்ட முன்மொழிவுகள்",
  "Targets & Incentives": "இலக்குகள் மற்றும் ஊக்கத்தொகைகள்",
  "Revenue Achieved": "ஈட்டப்பட்ட வருவாய்",
  "Submitted Bids": "சமர்ப்பிக்கப்பட்ட ஏலங்கள்",
  "Accepted Awards": "ஏற்றுக்கொள்ளப்பட்ட ஒப்பந்தங்கள்",
  "Achievement Rate": "சாதனை விகிதம்",

  // Project Manager & Construction Manager & Site Roles
  "Project Command Center": "திட்டக் கட்டளை மையம்",
  "PROJECT COMMAND CENTER": "திட்டக் கட்டளை மையம்",
  "Command Tasks Ledger": "கட்டளைப் பணிகள் பதிவேடு",
  "Proceed All Tasks": "அனைத்து பணிகளையும் தொடரவும்",
  "Assign Task": "பணி ஒதுக்கு",
  "Project Timeline": "திட்ட கால அட்டவணை",
  "BOQ Tracking": "BOQ கண்காணிப்பு",
  "Progress Monitoring": "முன்னேற்றக் கண்காணிப்பு",
  "Subcontractor Management": "துணை ஒப்பந்ததாரர் மேலாண்மை",
  "Document Control": "ஆவணக் கட்டுப்பாடு",
  "Approval Center": "ஒப்புதல் மையம்",
  "Leave Requests": "விடுப்பு விண்ணப்பங்கள்",
  "Project Progress": "திட்ட முன்னேற்றம்",
  "Site Monitoring": "தளக் கண்காணிப்பு",
  "Labour Productivity": "தொழிலாளர் உற்பத்தித்திறன்",
  "Material Tracking": "பொருள் கண்காணிப்பு",
  "Equipment Monitoring": "உபகரணக் கண்காணிப்பு",
  "Quality Control": "தரக் கட்டுப்பாடு",
  "Procurement": "கொள்முதல்",
  "Daily Site Reports": "தினசரி தள அறிக்கைகள்",
  "Daily Logs": "தினசரி பதிவுகள்",
  "Drawings & Blueprints": "வரைபடங்கள் மற்றும் புளூபிரிண்ட்கள்",
  "Safety Audits": "பாதுகாப்பு தணிக்கைகள்",
  "Productivity Index": "உற்பத்தித்திறன் குறியீடு",
  "On-site Materials Request": "தளப் பொருட்கள் கோரிக்கை",
  "Cube Testing Logs": "கான்கிரீட் சோதனைப் பதிவுகள்",
  "Blueprint Catalog": "வரைபடப் பட்டியல்",
  "NCR Records": "NCR பதிவுகள்",
  "Inspections": "ஆய்வுகள்",
  "NCR Center": "NCR மையம்",
  "Lab Testing": "ஆய்வகச் சோதனை",
  "Active NCRs": "செயலில் உள்ள NCRகள்",
  "Masonry & Bricklaying": "கொத்துவேலை மற்றும் செங்கல் கட்டுமானம்",
  "Pending Tasks": "நிலுவையில் உள்ள பணிகள்",
  "Quality Audit": "தரத் தணிக்கை",
  "Turnaround Time": "நிறைவேற்ற நேரம்",
  "Visual Progress": "காட்சி முன்னேற்றம்",
  "Predicted Delay": "கணிக்கப்பட்ட தாமதம்",

  // QS, Procurement, Store, Subcontractor, Finance, HR, Workforce
  "Cost Control Center": "செலவு கட்டுப்பாட்டு மையம்",
  "BOQ Value": "BOQ மதிப்பு",
  "Executed Work": "செய்யப்பட்ட வேலை",
  "Remaining Balance": "மீதமுள்ள இருப்பு",
  "Variation Orders": "மாறுபாடு ஆணைகள்",
  "Inventory Overview": "சரக்கு கண்ணோட்டம்",
  "Stock Ledger": "சரக்குப் பதிவேடு",
  "RFQ Control Center": "RFQ கட்டுப்பாட்டு மையம்",
  "Vendor Management": "விற்பனையாளர் மேலாண்மை",
  "Purchase Requisitions": "கொள்முதல் கோரிக்கைகள்",
  "Inventory Bins": "சரக்குப் பெட்டிகள்",
  "Goods Receipt (GRN)": "பொருட்கள் வரவு (GRN)",
  "Inter-Site (STN)": "தளங்களுக்கு இடையிலான மாற்றம் (STN)",
  "My Contracts": "எனது ஒப்பந்தங்கள்",
  "Progress Claims": "முன்னேற்றக் கோரிக்கைகள்",
  "Crew Attendance": "குழு வருகைப் பதிவு",
  "Material Indents": "பொருள் கோரிக்கைகள்",
  "Finance Ledger": "நிதிப் பதிவேடு",
  "Accounts Receivables": "பெறத்தக்க கணக்குகள்",
  "Accounts Payables": "செலுத்தத்தக்க கணக்குகள்",
  "Cash Flow Forecast": "பணப்புழக்க முன்னறிவிப்பு",
  "Cash Flow Center": "பணப்புழக்க மையம்",
  "Payout Approvals": "பணம் செலுத்தும் ஒப்புதல்கள்",
  "Tax & Compliance": "வரி மற்றும் இணக்கம்",
  "Audit & Statutory": "தணிக்கை மற்றும் சட்டப்பூர்வ",
  "Fixed Assets Inventory": "நிலையான சொத்துக்கள்",
  "Financial Reports": "நிதி அறிக்கைகள்",
  "Expenses Ledger": "செலவுப் பதிவேடு",
  "Project Cost Control": "திட்ட செலவு கட்டுப்பாடு",
  "Revenue Management": "வருவாய் மேலாண்மை",
  "Receivables": "பெறத்தக்கவை",
  "Payables": "செலுத்தத்தக்கவை",
  "Total Cost": "மொத்த செலவு",
  "Approved Limit": "அனுமதிக்கப்பட்ட வரம்பு",
  "Budget Utilization": "பட்ஜெட் பயன்பாடு",
  "Workforce Overview": "தொழிலாளர் கண்ணோட்டம்",
  "Worker Database": "தொழிலாளர் தரவுத்தளம்",
  "Headcount Audits": "ஆள்பலம் தணிக்கைகள்",
  "Payroll Integration": "சம்பளப் பட்டியல் ஒருங்கிணைப்பு",
  "Recruitment Center": "ஆட்சேர்ப்பு மையம்",
  "Employee Management": "ஊழியர் மேலாண்மை",
  "Attendance Management": "வருகை மேலாண்மை",
  "Payroll Center": "சம்பள மையம்",
  "Leave Management": "விடுப்பு மேலாண்மை",
  "Performance Management": "செயல்திறன் மேலாண்மை",
  "Training Center": "பயிற்சி மையம்",
  "Compliance Center": "இணக்க மையம்",
  "Employee Engagement": "ஊழியர் ஈடுபாடு",
  "Apply for Leave": "விடுப்புக்கு விண்ணப்பி",
  "Casual Leave": "தற்செயல் விடுப்பு",

  // Sales, Marketing, Client, Vendor, Super Admin
  "Dashboard Overview": "டாஷ்போர்டு கண்ணோட்டம்",
  "My Leads": "எனது லீட்கள்",
  "Lead Qualification": "லீட் தகுதி மதிப்பீடு",
  "Follow-up Center": "தொடர் நடவடிக்கை மையம்",
  "Proposal Tracker": "திட்ட முன்மொழிவு கண்காணிப்பு",
  "Client Communication": "வாடிக்கையாளர் தொடர்பு",
  "Sales Pipeline": "விற்பனை நிலைவரிசை",
  "Revenue Tracker": "வருவாய் கண்காணிப்பு",
  "Conversion Tracker": "மாற்றக் கண்காணிப்பு",
  "Daily Activity": "தினசரி செயல்பாடு",
  "Calendar View": "நாள்காட்டி காட்சி",
  "Lead Gen Center": "லீட் உருவாக்க மையம்",
  "Lead Generation Center": "லீட் உருவாக்க மையம்",
  "Campaign Performance": "பிரச்சார செயல்திறன்",
  "Campaign Management": "பிரச்சார மேலாண்மை",
  "Digital Marketing": "டிஜிட்டல் மார்க்கெட்டிங்",
  "SEO Analytics": "SEO பகுப்பாய்வு",
  "SEO Performance": "SEO செயல்திறன்",
  "Social Media Center": "சமூக ஊடக மையம்",
  "Social Media Overview": "சமூக ஊடக கண்ணோட்டம்",
  "Website Analytics": "இணையதள பகுப்பாய்வு",
  "Google Ads": "கூகுள் விளம்பரங்கள்",
  "Meta Ads": "மெட்டா விளம்பரங்கள்",
  "Content Management": "உள்ளடக்க மேலாண்மை",
  "Content Calendar": "உள்ளடக்க நாள்காட்டி",
  "Content Creation": "உள்ளடக்க உருவாக்கம்",
  "Marketing ROI": "சந்தைப்படுத்தல் ROI",
  "Marketing Budget": "சந்தைப்படுத்தல் பட்ஜெட்",
  "Marketing Spend": "சந்தைப்படுத்தல் செலவு",
  "Competitor Analysis": "போட்டியாளர் பகுப்பாய்வு",
  "Competitor Monitoring": "போட்டியாளர் கண்காணிப்பு",
  "Ad Performance": "விளம்பர செயல்திறன்",
  "Team Performance": "குழு செயல்திறன்",
  "Lead Quality Analysis": "லீட் தர பகுப்பாய்வு",
  "My Tasks": "எனது பணிகள்",
  "Lead Sources": "லீட் ஆதாரங்கள்",
  "SEO Tasks": "SEO பணிகள்",
  "Social Media": "சமூக ஊடகம்",
  "Website Management": "இணையதள மேலாண்மை",
  "Google Business Profile": "கூகுள் வணிக சுயவிவரம்",
  "Project Portfolio": "திட்டத் தொகுப்பு",
  "Performance Tracker": "செயல்திறன் கண்காணிப்பு",
  "Active Campaigns": "செயலில் உள்ள பிரச்சாரங்கள்",
  "New Leads": "புதிய லீட்கள்",
  "Leads": "லீட்கள்",
  "Bounce Rate": "பவுன்ஸ் விகிதம்",
  "Keywords Ranked": "தரவரிசைப்படுத்தப்பட்ட முக்கிய வார்த்தைகள்",
  "Top 10 Keywords": "முதல் 10 முக்கிய வார்த்தைகள்",
  "Site Visit": "தளப் பார்வை",
  "Construction Stages": "கட்டுமான நிலைகள்",
  "Invoices & Payments": "விலைப்பட்டியல்கள் மற்றும் கொடுப்பனவுகள்",
  "Snag & Warranty (DLP)": "குறைபாடு மற்றும் உத்தரவாதம் (DLP)",
  "RFQ Quotations": "RFQ விலைப்புள்ளிகள்",
  "Purchase Orders": "கொள்முதல் ஆணைகள்",
  "Payments & Invoices": "கொடுப்பனவுகள் மற்றும் விலைப்பட்டியல்கள்",
  "Organizations": "நிறுவனங்கள்",
  "Subscriptions": "சந்தாக்கள்",
  "ERP Modules": "ERP தொகுதிகள்",
  "AI Configuration": "AI கட்டமைப்பு",
  "System Health": "கணினி ஆரோக்கியம்",

  // AI Assistants
  "AI Executive Assistant": "AI நிர்வாக உதவியாளர்",
  "AI Business Assistant": "AI வணிக உதவியாளர்",
  "AI Project Assistant": "AI திட்ட உதவியாளர்",
  "Pre-Project AI Estimator": "திட்ட முன் AI மதிப்பீட்டாளர்",
  "AI Construction Assistant": "AI கட்டுமான உதவியாளர்",
  "AI Site Operations": "AI தள செயல்பாடுகள்",
  "AI Progress & Delay Analyzer": "AI முன்னேற்ற & தாமத பகுப்பாய்வி",
  "AI Quality Engineer": "AI தரப் பொறியாளர்",
  "AI Cost Assistant": "AI செலவு உதவியாளர்",
  "AI Procurement Assistant": "AI கொள்முதல் உதவியாளர்",
  "AI Contract Assistant": "AI ஒப்பந்த உதவியாளர்",
  "AI Expense Audits": "AI செலவு தணிக்கைகள்",
  "AI Finance Assistant": "AI நிதி உதவியாளர்",
  "AI Workforce Planner": "AI தொழிலாளர் திட்டமிடுபவர்",
  "AI HR Assistant": "AI மனிதவள உதவியாளர்",
  "AI Sales Assistant": "AI விற்பனை உதவியாளர்",
  "AI Marketing Assistant": "AI சந்தைப்படுத்தல் உதவியாளர்",
  "AI Content Assistant": "AI உள்ளடக்க உதவியாளர்",
  "AI Concierge": "AI வாடிக்கையாளர் உதவியாளர்",
  "AI Assistant": "AI உதவியாளர்",

  // Metrics & Misc
  "Active Projects": "செயலில் உள்ள திட்டங்கள்",
  "Delayed Projects": "தாமதமான திட்டங்கள்",
  "Project Value": "திட்ட மதிப்பு",
  "Progress": "முன்னேற்றம்",
  "Physical Progress": "உடல்ரீதியான முன்னேற்றம்",
  "Physical Completion": "முடிவுற்ற அளவு",
  "Expected Progress": "எதிர்பார்க்கப்படும் முன்னேற்றம்",
  "Planned Progress (%)": "திட்டமிட்ட முன்னேற்றம் (%)",
  "Average Progress": "சராசரி முன்னேற்றம்",
  "Budget": "பட்ஜெட்",
  "Target Budget": "இலக்கு பட்ஜெட்",
  "Total Budget": "மொத்த பட்ஜெட்",
  "Total Expenses": "மொத்த செலவுகள்",
  "Budget Used": "பயன்படுத்திய பட்ஜெட்",
  "Budget (₹ Cr)": "பட்ஜெட் (₹ கோடி)",
  "Profit Margin": "லாப வரம்பு",
  "Overall Profit Margin": "மொத்த லாப வரம்பு",
  "Pending Approvals": "நிலுவையில் உள்ள ஒப்புதல்கள்",
  "Approval Status": "ஒப்புதல் நிலை",
  "Delay Risk": "தாமத அபாயம்",
  "Timeline Delay": "கால அட்டவணை தாமதம்",
  "Revenue MTD": "மாத வருவாய்",
  "Revenue (MTD)": "வருவாய் (MTD)",
  "Gross Profit": "மொத்த லாபம்",
  "Net Profit": "நிகர லாபம்",
  "Cash Position": "பண இருப்பு",
  "Safety Score": "பாதுகாப்பு மதிப்பெண்",
  "PPE Compliance": "PPE பாதுகாப்பு இணக்கம்",
  "Major Incidents": "பெரிய விபத்துக்கள்",
  "QC Pass Rate": "தரச் சோதனை தேர்ச்சி விகிதம்",
  "Project Budget Burn MTD (₹)": "திட்ட பட்ஜெட் செலவு MTD (₹)",
  "Subcontractors Progress Rating": "துணை ஒப்பந்ததாரர் முன்னேற்ற மதிப்பீடு",
  "Total Leads": "மொத்த லீட்கள்",
  "Qualified Leads": "தகுதியான லீட்கள்",
  "Leads Generated": "உருவாக்கப்பட்ட லீட்கள்",
  "Proposals Sent": "அனுப்பப்பட்ட முன்மொழிவுகள்",
  "Pipeline Value": "விற்பனைத் திட்ட மதிப்பு",
  "Pipeline Status": "விற்பனை நிலை",
  "Win Probability": "வெற்றி வாய்ப்பு",
  "Conversion Rate": "மாற்ற விகிதம்",
  "Cost Per Lead": "ஒரு லீடுக்கான செலவு",
  "Avg Cost Per Lead (CPL)": "சராசரி ஒரு லீட் செலவு (CPL)",
  "Impressions": "பார்வைகள்",
  "Clicks": "கிளிக்குகள்",
  "Conversions": "மாற்றங்கள்",
  "Contract Value": "ஒப்பந்த மதிப்பு",
  "Total Contract Value": "மொத்த ஒப்பந்த மதிப்பு",
  "Total Value": "மொத்த மதிப்பு",
  "Total Capital Target": "மொத்த மூலதன இலக்கு",
  "Committed Value": "உறுதிப்படுத்தப்பட்ட மதிப்பு",
  "Target Handover": "இலக்கு ஒப்படைப்பு",
  "Allocated Site": "ஒதுக்கப்பட்ட தளம்",
  "Material Name": "பொருளின் பெயர்",
  "Skilled Masons": "திறமையான கொத்தனார்கள்",
  "Engineers": "பொறியாளர்கள்",
  "Structural": "கட்டமைப்பு",
  "Architectural": "கட்டிடக்கலை",
  "Plumbing & Fire": "குழாய் மற்றும் தீயணைப்பு",
  "Commercial": "வணிகம்",
  "Residential": "குடியிருப்பு",
  "Institutional": "நிறுவன ரீதியான",
  "Architect Spec": "கட்டிடக்கலை விவரக்குறிப்பு",
  "Built-Up Area (sq ft)": "கட்டுமானப் பரப்பளவு (சதுர அடி)",
  "Built-up Area (Sq.Ft)": "கட்டுமானப் பரப்பளவு (சதுர அடி)",
  "Built-up Size": "கட்டுமான அளவு",
  "Carpet Area": "கார்பெட் பரப்பளவு",
  "Reach": "சென்றடைந்த அளவு",
  "Views": "பார்வைகள்",
  "Total": "மொத்தம்",
  "Duration (Days)": "கால அளவு (நாட்கள்)",
  "Duration / Dates": "கால அளவு / தேதிகள்",
  "Account details": "கணக்கு விவரங்கள்",
  "All requisitions cleared": "அனைத்து கோரிக்கைகளும் முடிக்கப்பட்டன",
  "Contingency Buffer": "அவசரகால நிதி இருப்பு",
  "Delays and Risk Assessments": "தாமதங்கள் மற்றும் ஆபத்து மதிப்பீடுகள்",
  "Committed POs & Contracts": "உறுதிப்படுத்தப்பட்ட PO மற்றும் ஒப்பந்தங்கள்",
  "Completion Rating": "முடிவு மதிப்பீடு",
  "Minimum 6 characters": "குறைந்தது 6 எழுத்துக்கள்",
  "Sidebar navigation items (split by pipe |)": "பக்கவாட்டு மெனு உருப்படிகள் (| மூலம் பிரிக்கப்பட்டது)",
  "Sidebar Menu Items (Separated by |)": "பக்கவாட்டு மெனு உருப்படிகள் (| மூலம் பிரிக்கப்பட்டது)",
  "AI Assistant suggestion chips (split by pipe |)": "AI உதவியாளர் பரிந்துரைகள் (| மூலம் பிரிக்கப்பட்டது)",
  "AI suggestions (Separated by |)": "AI பரிந்துரைகள் (| மூலம் பிரிக்கப்பட்டது)",

  // Cross-role high-frequency cards, tables & widgets
  "Lead Name": "முன்னணி வாடிக்கையாளர் பெயர்",
  "Campaign Name": "பிரச்சாரப் பெயர்",
  "Website": "இணையதளம்",
  "ROI": "முதலீட்டு வருமானம் (ROI)",
  "Proposal": "வணிக முன்மொழிவு",
  "Monthly Target": "மாதாந்திர இலக்கு",
  "Projects Target": "திட்ட இலக்கு",
  "Revenue Target": "வருவாய் இலக்கு",
  "Monthly Revenue Quota": "மாதாந்திர வருவாய் இலக்கு",
  "Qualified Leads Quota": "தகுதியான வாடிக்கையாளர் இலக்கு",
  "Tenders Won Rate": "வென்ற டெண்டர் விகிதம்",
  "New High-Value Lead": "புதிய உயர்-மதிப்பு வாடிக்கையாளர்",
  "Tender Bid Shortlisted (L1)": "டெண்டர் ஏலம் தேர்வு (L1)",
  "Commercial Proposal Under Review": "வணிக முன்மொழிவு பரிசீலனையில்",
  "New Opportunity Registered": "புதிய வாய்ப்பு பதிவு செய்யப்பட்டது",
  "New 3D Architectural Model Received": "புதிய 3D கட்டிடக்கலை மாதிரி பெறப்பட்டது",
  "High-Priority Procurement Order (PO)": "உயர்-முன்னுரிமை கொள்முதல் ஆணை (PO)",
  "Capital Expenditure (CapEx) Request": "மூலதனச் செலவு (CapEx) கோரிக்கை",
  "Site Workforce Shortage Alert": "தளப் பணியாளர் பற்றாக்குறை எச்சரிக்கை",
  "Review 3D Architectural Models": "3D கட்டிடக்கலை மாதிரிகளை மதிப்பாய்வு செய்க",
  "Authorize Board POs & CapEx": "வாரிய PO & CapEx ஒப்புதல் அளிக்கவும்",
  "Issue Executive Directive": "நிர்வாக உத்தரவை வெளியிடுக",
  "Workforce Strength Audit": "பணியாளர் எண்ணிக்கை தணிக்கை",
  "Financial Command & Cash Flow": "நிதி கட்டுப்பாடு & பணப்புழக்கம்",
  "Passed Audits": "தேர்ச்சி பெற்ற தணிக்கைகள்",
  "Incidents Logged": "பதிவான சம்பவங்கள்",
  "High / Medium Risk": "அதிக / நடுத்தர ஆபத்து",
  "in investigation": "விசாரணையில்",
  "Total Employees & Payroll Verification": "மொத்த ஊழியர்கள் & சம்பள சரிபார்ப்பு",
  "Subcontractor Labour Strength Breakdown": "துணை ஒப்பந்ததாரர் தொழிலாளர் விவரம்",
  "Workforce Retention & Attrition Diagnostic": "பணியாளர் தக்கவைப்பு & விலகல் ஆய்வு",
  "Workforce Productivity & Output Score": "பணியாளர் உற்பத்தித்திறன் & வெளியீட்டு மதிப்பெண்",
  "Corporate & Safety Training Tracker": "நிறுவன & பாதுகாப்பு பயிற்சி கண்காணிப்பு",
  "Property Ownership & Legal Dossier": "சொத்து உரிமை & சட்ட ஆவணக் கோப்பு",
  "Unit Allocated": "ஒதுக்கப்பட்ட அலகு",
  "Possession Target": "ஒப்படைப்பு இலக்கு",
  "OC Compliance": "OC இணக்கம்",
  "Construction Milestone & Completion Audit": "கட்டுமான மைல்கல் & நிறைவு தணிக்கை",
  "Substructure / Raft": "அடித்தளம் / ராஃப்ட்",
  "Superstructure Frame": "மேற்கட்டுமான அமைப்பு",
  "Finishing & MEP": "இறுதிப் பணிகள் & MEP",
  "Handover Readiness": "ஒப்படைப்புத் தயார்நிலை",
  "5-Year DLP Warranty & Defects Assurance": "5-ஆண்டு DLP உத்தரவாதம் & குறைபாடு காப்பு",
  "Structural Warranty": "கட்டமைப்பு உத்தரவாதம்",
  "Seepage & Waterproofing": "கசிவு & நீர்ப்புகாப்பு",
  "Fixtures & Electricals": "பொருத்துதல்கள் & மின்சாதனங்கள்",
  "Total Open Snag Tickets": "மொத்த திறந்த குறைபாடு டிக்கெட்டுகள்",
  "Active Construction Portfolios": "செயலில் உள்ள கட்டுமானத் தொகுப்புகள்",
  "Commercial Developments": "வணிக வளர்ச்சிகள்",
  "Residential Enclaves": "குடியிருப்பு வளாகங்கள்",
  "Infrastructure Projects": "உள்கட்டமைப்புத் திட்டங்கள்",
  "On-Time Schedule Adherence Audit": "நேர அட்டவணை கடைப்பிடிப்பு தணிக்கை",
  "Minor Schedule Variance (-2% to -5%)": "சிறிய கால அட்டவணை மாறுபாடு (-2% முதல் -5%)",
  "Critical Schedule Variance (-10% to -15%)": "முக்கிய கால அட்டவணை மாறுபாடு (-10% முதல் -15%)",
  "Zero-Variance Targets": "மாறுபாடற்ற இலக்குகள்",
  "Delayed Projects & Schedule Variance Register": "தாமதமான திட்டங்கள் & கால அட்டவணை மாறுபாடு பதிவேடு",
  "Workforce Logistics & Muster Roll": "பணியாளர் தளவாடங்கள் & வருகைப் பதிவேடு",
  "Concrete & RMC Placement": "கான்கிரீட் & RMC போடுதல்",
  "Plastering & Rendering": "பூச்சு & சமன்படுத்துதல்",
  "MEP Electrical / Plumbing": "MEP மின்சாரம் / குழாய் பணி",
  "Carpentry & Finishing": "தச்சு & இறுதிப் பணிகள்",
  "HSE Safety Audit & Compliance Certification": "HSE பாதுகாப்பு தணிக்கை & இணக்கச் சான்றிதழ்",
  "Daily Toolbox Safety Talks": "தினசரி பாதுகாப்பு விளக்கக் கூட்டங்கள்",
  "PPE Compliance Index": "PPE பாதுகாப்பு இணக்கக் குறியீடு",
  "Near-Miss Incidents": "விபத்து தவிர்ப்பு நிகழ்வுகள்",
  "Lost-Time Injuries (LTI)": "பணி நேர இழப்பு காயங்கள் (LTI)",
  "QA/QC Structural Testing & Cube Strength Pass Rate": "QA/QC கட்டமைப்பு சோதனை & கியூப் வலிமை தேர்ச்சி விகிதம்",
  "Projects At Schedule Risk Audit": "கால அட்டவணை ஆபத்தில் உள்ள திட்டங்கள்",
  "Active Sites with Critical Path Bottlenecks": "முக்கிய பாதை தடைகள் உள்ள செயலில் உள்ள தளங்கள்",
  "High Risk Delay Hotspots (> 60% Variance Risk)": "அதிக ஆபத்து தாமத இடங்கள் (> 60% மாறுபாடு ஆபத்து)",
  "Refresh Data": "தரவைப் புதுப்பி",
  "Scheduled": "திட்டமிடப்பட்டது",
  "SUCCESS": "வெற்றி",
  "Closed Won": "ஒப்பந்தம் வென்றது",
  "Submitted": "சமர்ப்பிக்கப்பட்டது",
  "Realized": "நிறைவேறியது",
  "Materials": "பொருட்கள்",
  "Heavy Machineries": "கனரக இயந்திரங்கள்",
  "Referrals": "பரிந்துரைகள்",
  "Participated": "பங்கேற்றது",
  "Fixed Deposits": "நிலையான வைப்புகள்",
  "Cement": "சிமெண்ட்",
  "Certified": "சான்றளிக்கப்பட்டது",
  "Processed": "செயலாக்கப்பட்டது",
  "Monthly": "மாதாந்திரம்",
  "Annual": "ஆண்டுதோறும்",
  "Audited": "தணிக்கை செய்யப்பட்டது",
  "Certified & Filed": "சான்றளிக்கப்பட்டு தாக்கல் செய்யப்பட்டது",
  "Strong Performer": "சிறந்த செயல்திறன்",
  "Site Engineer's Justification": "தளப் பொறியாளரின் விளக்கம்",
  "Diagnostics Commands": "கண்டறிதல் கட்டளைகள்",
  "Value (₹ Cr)": "மதிப்பு (₹ கோடி)",
  "Requester": "கோரிக்கையாளர்",
  "Progress %": "முன்னேற்றம் %",
  "Detected Issues": "கண்டறியப்பட்ட சிக்கல்கள்",
  "Initial Status": "ஆரம்ப நிலை",
  "Monthly Volume": "மாதாந்திர அளவு",
  "Calls": "அழைப்புகள்",
  "Directions": "திசைகள்",
  "On-Site Active": "தளத்தில் செயலில்",
  "Accepted": "ஏற்றுக்கொள்ளப்பட்டது",
  "Shortlisted": "பட்டியலிடப்பட்டது",
  "Under Maintenance": "பராமரிப்பில்",
  "Nearing Limit": "வரம்பை நெருங்குகிறது",
  "Under Budget": "பட்ஜெட்டுக்குள்",
  "Labor / Subcontract": "தொழிலாளர் / துணை ஒப்பந்தம்",
  "Equipment Rental": "உபகரண வாடகை",
  "Site Overhead & Fuel": "தள மேல்வரி & எரிபொருள்",
  "Office Admin": "அலுவலக நிர்வாகம்",
  "Liquid Funds": "ரொக்க நிதி",
  "Document": "ஆவணம்",
  "Generated by": "உருவாக்கியது",
  "Project Curing Timeline": "திட்ட குணப்படுத்தும் கால அட்டவணை",
  "End Date": "முடிவு தேதி",
  "Timeline Curing Analytics": "கால அட்டவணை பகுப்பாய்வு",
  "AI Detected On-Site Inconsistencies": "AI கண்டறிந்த தள முரண்பாடுகள்",
  "No major structural or material anomalies detected in this active building zone.": "இந்த செயலில் உள்ள கட்டிடப் பகுதியில் பெரிய கட்டமைப்பு அல்லது பொருள் முரண்பாடுகள் எதுவும் கண்டறியப்படவில்லை.",
  "AI Curing & Recovery Suggestions": "AI மீட்பு & திருத்தப் பரிந்துரைகள்",
  "AI Requirements Forecast": "AI தேவைகள் முன்னறிவிப்பு",
  "On-Track Compliance": "நேர அட்டவணை இணக்கம்",
  "Recognized MTD": "அங்கீகரிக்கப்பட்ட MTD",
  "Physical Milestone": "உடல்ரீதியான மைல்கல்",
  "Total Project Value": "மொத்த திட்ட மதிப்பு",
  "Total Cost Incurred": "மொத்த செலவான தொகை",
  "Time": "நேரம்",
  "Total Inspections": "மொத்த ஆய்வுகள்",
  "Open NCRs": "திறந்த NCR-கள்",
  "Compliance Pass Rate": "இணக்கத் தேர்ச்சி விகிதம்",
  "Unit Rate": "அலகு விலை",
  "Hot": "அதிக முன்னுரிமை",
  "Dashboard Profile": "டாஷ்போர்டு சுயவிவரம்",
  "Total Pending": "மொத்த நிலுவை",
  "3D Models Pending": "நிலுவை 3D மாதிரிகள்",
  "Standard POs Approved": "ஏற்ற PO-கள்",
  "Rejected Total": "நிராகரித்தவை",
  "Chairman Remark Audit": "தலைவர் கருத்து தணிக்கை",
  "Online": "இணைப்பில்",
  "Teams & Staff Portal": "அணிகள் & பணியாளர் போர்டல்",
  "Username": "பயனர்பெயர்",
  "Projects Won": "வென்ற திட்டங்கள்",
  "Wins": "வெற்றிகள்",
  "Commercial Value": "வணிக மதிப்பு",
  "Estimated Budget": "மதிப்பிடப்பட்ட பட்ஜெட்",
  "Submission Date": "சமர்ப்பித்த தேதி",
  "Negotiation": "பேச்சுவார்த்தை",
  "Sent": "அனுப்பப்பட்டது",
  "Market Share (%)": "சந்தைப் பங்கு (%)",
  "Active Sites": "செயலில் உள்ள தளங்கள்",
  "Potential": "வாய்ப்பு",
  "Add Lead": "புதிய வாடிக்கையாளரைச் சேர்",
  "Track": "கண்காணி",
  "Phone Contact": "தொலைபேசி தொடர்பு",
  "Budget (₹)": "பட்ஜெட் (₹)",
  "Referral": "பரிந்துரை",
  "Contact Phone": "தொடர்பு தொலைபேசி",
  "Spend": "செலவு",
  "Website SEO": "இணையதள SEO",
  "Facebook Ads": "Facebook விளம்பரங்கள்",
  "Weighted Value": "எடையிடப்பட்ட மதிப்பு",
  "Probability-adjusted revenue yield": "நிகழ்தகவு அடிப்படையிலான வருவாய் மதிப்பு",
  "Average Win Rate": "சராசரி வெற்றி விகிதம்",
  "Review": "மதிப்பாய்வு",
  "Client Organization": "வாடிக்கையாளர் நிறுவனம்",
  "Value": "மதிப்பு",
  "Create Proposal": "முன்மொழிவு உருவாக்கு",
  "Proposal Title": "முன்மொழிவு தலைப்பு",
  "Scope Description": "பணி வரம்பு விளக்கம்",
  "Format": "வடிவம்",
  "Size": "அளவு",
  "Achieved Revenue": "அடைந்த வருவாய்",
  "Top Performer": "சிறந்த செயல்திறனாளர்",
  "Leads Handled": "கையாண்ட வாடிக்கையாளர்கள்",
  "Deals Won": "வென்ற ஒப்பந்தங்கள்",
  "Quota Achieved": "அடைந்த இலக்கு",
  "Tendering Authority": "டெண்டர் ஆணையம்",
  "Lost": "தோல்வி",
  "Typology / Area": "வகை / பரப்பளவு",
  "Click to view detailed project list by status": "நிலை வாரியான விரிவான திட்டப் பட்டியலைக் காண கிளிக் செய்க",
  "Delete Approval Order": "ஒப்புதல் ஆணையை நீக்கு",
  "Planned Progress": "திட்டமிட்ட முன்னேற்றம்",
  "Actual Progress": "உண்மையான முன்னேற்றம்",
  "Planned": "திட்டமிட்டது",
  "Actual": "உண்மையானது",
  "Available balance": "கிடைக்கும் இருப்பு",
  "Overheads": "மேல்வரிச் செலவுகள்",
  "Others": "மற்றவை",
  "Reload Requests": "கோரிக்கைகளைப் புதுப்பி",
  "Total Returns (YTD)": "மொத்த வருமானம் (YTD)",
  "Total Portfolio Value": "மொத்த தொகுப்பு மதிப்பு",
  "Actual Cost": "உண்மையான செலவு",
  "Days Without Incident": "விபத்தில்லாத நாட்கள்",
  "Minor Incidents": "சிறிய விபத்துக்கள்",
  "Score": "மதிப்பெண்",
  "Average Safety Score": "சராசரி பாதுகாப்பு மதிப்பெண்",
  "Initiative Name": "முன்முயற்சி பெயர்",
  "Owner": "பொறுப்பாளர்",
  "Timeline": "கால அட்டவணை",
  "Total Employees": "மொத்த ஊழியர்கள்",
  "Labour Strength": "தொழிலாளர் எண்ணிக்கை",
  "Attrition Rate": "விலகல் விகிதம்",
  "Productivity Score": "உற்பத்தித்திறன் மதிப்பெண்",
  "Carpenters": "தச்சர்கள்",
  "Site Supervisor": "தள மேற்பார்வையாளர்",
  "Snagging": "குறைபாடு சரிசெய்தல்",
  "All Categories": "அனைத்து வகைகளும்",
  "e.g. John Doe": "எ.கா. அருண் குமார்",
  "e.g. Prestige Estates Ltd": "எ.கா. பிரஸ்டீஜ் எஸ்டேட்ஸ் லிமிடெட்",
  "e.g. Chennai": "எ.கா. சென்னை",
  "e.g. Ramesh Kumar": "எ.கா. ரமேஷ் குமார்",
  "Defects Liability Period Underwritten by BuildWell Constructions": "பில்ட்வெல் கட்டுமான நிறுவனத்தால் உறுதிசெய்யப்பட்ட குறைபாடு பொறுப்புக் காலம்",
  "High-Value Receivable Overdue": "உயர்-மதிப்பு வரவு நிலுவையில்",
  "Urgent Subcontractor Payable Due": "அவசர துணை ஒப்பந்ததாரர் நிலுவைத் தொகை",
  "Statutory GST Filing Deadline": "சட்டரீதியான GST தாக்கல் கடைசி தேதி",
  "AI Cash Flow Forecast Updated": "AI பணப்புழக்க முன்னறிவிப்பு புதுப்பிக்கப்பட்டது",
  "Payout Approval Requested": "பணம் வழங்கல் ஒப்புதல் கோரப்பட்டது",
  "Jan": "ஜன",
  "Feb": "பிப்",
  "Mar": "மார்",
  "Apr": "ஏப்",
  "May": "மே",
  "Jun": "ஜூன்",
  "Jul": "ஜூலை",
  "Aug": "ஆக",
  "Sep": "செப்",
  "Oct": "அக்",
  "Nov": "நவ",
  "Dec": "டிச",
};

const TA_WEEKDAYS: Record<string, string> = {
  monday: "திங்கள்",
  tuesday: "செவ்வாய்",
  wednesday: "புதன்",
  thursday: "வியாழன்",
  friday: "வெள்ளி",
  saturday: "சனி",
  sunday: "ஞாயிறு",
};

const TA_MONTHS: Record<string, string> = {
  january: "ஜனவரி",
  february: "பிப்ரவரி",
  march: "மார்ச்",
  april: "ஏப்ரல்",
  may: "மே",
  june: "ஜூன்",
  july: "ஜூலை",
  august: "ஆகஸ்ட்",
  september: "செப்டம்பர்",
  october: "அக்டோபர்",
  november: "நவம்பர்",
  december: "டிசம்பர்",
  jan: "ஜன",
  feb: "பிப்",
  mar: "மார்",
  apr: "ஏப்",
  jun: "ஜூன்",
  jul: "ஜூலை",
  aug: "ஆக",
  sep: "செப்",
  oct: "அக்",
  nov: "நவ",
  dec: "டிச",
};

const LOWER_EN_TO_TA: Record<string, string> = {};
for (const [k, v] of Object.entries(EN_TO_TA)) {
  LOWER_EN_TO_TA[k.toLowerCase()] = v;
}

/**
 * Translates UI strings cleanly without creating half-English / half-Tamil ("Tanglish") fragments.
 * Handles exact matches, numbered headings, trailing arrows/colons, and full dynamic sentence patterns.
 */
function translateToTamil(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < 2) return null;
  if (/[\u0B80-\u0BFF]/.test(trimmed)) return null;
  if (isOrganizationName(trimmed)) return null;

  // 1. Exact match (static dictionary or dynamic runtime cache)
  const exact = EN_TO_TA[trimmed] || LOWER_EN_TO_TA[trimmed.toLowerCase()] || runtimeTaCache[trimmed];
  if (exact) return exact;

  // 2. Numbered prefix: "01. EXECUTIVE SUMMARY" -> "01. நிர்வாகச் சுருக்கம்"
  const numPrefix = trimmed.match(/^(\d{1,2}\.\s+)(.+)$/);
  if (numPrefix) {
    const core = numPrefix[2].trim();
    const trCore = EN_TO_TA[core] || LOWER_EN_TO_TA[core.toLowerCase()];
    if (trCore) return numPrefix[1] + trCore;
  }

  // 3. Suffix punctuation/arrows: "Status:" -> "நிலை:", "Click to View All →" -> "அனைத்தையும் காண கிளிக் செய்க →"
  const suffixMatch = trimmed.match(/^(.+?)(\s*(?::|→|↗|🔍|\*)+)$/);
  if (suffixMatch) {
    const core = suffixMatch[1].trim();
    const trCore = EN_TO_TA[core] || LOWER_EN_TO_TA[core.toLowerCase()];
    if (trCore) return trCore + suffixMatch[2];
  }

  // 4. Full-sentence / dynamic-template rules (zero half-word mixing!)
  let m: RegExpMatchArray | null;

  if ((m = trimmed.match(/^Good Morning,\s*(.+)$/i))) {
    const name = EN_TO_TA[m[1].trim()] || m[1].trim();
    return `காலை வணக்கம், ${name}`;
  }
  if ((m = trimmed.match(/^Good Afternoon,\s*(.+)$/i))) {
    const name = EN_TO_TA[m[1].trim()] || m[1].trim();
    return `மதிய வணக்கம், ${name}`;
  }
  if ((m = trimmed.match(/^Good Evening,\s*(.+)$/i))) {
    const name = EN_TO_TA[m[1].trim()] || m[1].trim();
    return `மாலை வணக்கம், ${name}`;
  }
  if ((m = trimmed.match(/^Here's what's happening with (.+?) today\.?$/i))) {
    return `இன்று ${m[1].trim()} நிறுவனத்தில் நடைபெறும் செயல்பாடுகள்:`;
  }
  if ((m = trimmed.match(/^Real-time MySQL snapshot of (.+?)\s*\((.+?)\s*Tier\)$/i))) {
    const tierTr = EN_TO_TA[m[2].trim()] || m[2].trim();
    return `${m[1].trim()} (${tierTr}) — நேரலை MySQL தரவு`;
  }
  if ((m = trimmed.match(/^Org:\s*(.+)$/i))) {
    return `நிறுவனம்: ${m[1].trim()}`;
  }
  if ((m = trimmed.match(/^Active Organization:\s*(.+)$/i))) {
    return `செயலில் உள்ள நிறுவனம்: ${m[1].trim()}`;
  }
  if ((m = trimmed.match(/^(\d+)\s+Active$/i))) return `${m[1]} செயலில்`;
  if ((m = trimmed.match(/^(\d+)\s+Delayed$/i))) return `${m[1]} தாமதம்`;
  if ((m = trimmed.match(/^(\d+)\s+Planning$/i))) return `${m[1]} திட்டமிடல்`;
  if ((m = trimmed.match(/^(\d+)\s+cranes under service$/i))) return `${m[1]} கிரேன்கள் பராமரிப்பில்`;
  if ((m = trimmed.match(/^(\d+%)\s+active on-site$/i))) return `${m[1]} தளத்தில் பணியில்`;
  if ((m = trimmed.match(/^(\d+)\s+Sites$/i))) return `${m[1]} தளங்கள்`;
  if ((m = trimmed.match(/^(\d+)\s+Sites Online$/i))) return `${m[1]} தளங்கள் இணைப்பில்`;
  if ((m = trimmed.match(/^(\d+)\s+Workers$/i))) return `${m[1]} தொழிலாளர்கள்`;
  if ((m = trimmed.match(/^(\d+)\s+Units$/i))) return `${m[1]} அலகுகள்`;
  if ((m = trimmed.match(/^(\d+)\s+Checks$/i))) return `${m[1]} ஆய்வுகள்`;
  if ((m = trimmed.match(/^(\d+)\s+passed$/i))) return `${m[1]} தேர்ச்சி`;
  if ((m = trimmed.match(/^(\d+)\s+failures$/i))) return `${m[1]} தோல்விகள்`;
  if ((m = trimmed.match(/^(\d+)\s+pending$/i))) return `${m[1]} நிலுவையில்`;
  if ((m = trimmed.match(/^(\d+)\s+POs$/i))) return `${m[1]} கொள்முதல் ஆணைகள்`;
  if ((m = trimmed.match(/^(\d+)\s+MRs$/i))) return `${m[1]} பொருள் கோரிக்கைகள்`;
  if ((m = trimmed.match(/^(\d+)\s+Orders?$/i))) return `${m[1]} ஆணைகள்`;
  if ((m = trimmed.match(/^(\d+)\s+Models?$/i))) return `${m[1]} மாதிரிகள்`;
  if ((m = trimmed.match(/^(\d+)\s+Requests?$/i))) return `${m[1]} கோரிக்கைகள்`;
  if ((m = trimmed.match(/^(\d+)\s+Total Pending$/i))) return `${m[1]} மொத்தம் நிலுவை`;
  if ((m = trimmed.match(/^Pending 3D Models\s*\((\d+)\)$/i))) return `நிலுவை 3D மாதிரிகள் (${m[1]})`;
  if ((m = trimmed.match(/^Approved Models\s*\((\d+)\)$/i))) return `ஏற்ற மாதிரிகள் (${m[1]})`;
  if ((m = trimmed.match(/^Rejected \/ Revoked\s*\((\d+)\)$/i))) return `நிராகரிப்பு (${m[1]})`;
  if ((m = trimmed.match(/^All\s*\((\d+)\)$/i))) return `அனைத்தும் (${m[1]})`;
  if ((m = trimmed.match(/^Active\s*\((\d+)\)$/i))) return `செயலில் (${m[1]})`;
  if ((m = trimmed.match(/^Delayed\s*\((\d+)\)$/i))) return `தாமதம் (${m[1]})`;
  if ((m = trimmed.match(/^Rejected\s*\((\d+)\)$/i))) return `நிராகரிப்பு (${m[1]})`;
  if ((m = trimmed.match(/^(\d+%)\s+Signed$/i))) return `${m[1]} கையொப்பம்`;
  if ((m = trimmed.match(/^(.+?)\s*•\s*Live MySQL$/i))) return `${m[1].trim()} • நேரலை MySQL`;
  if ((m = trimmed.match(/^(\d+)\s+Active Projects Deployed$/i))) return `${m[1]} செயலில் உள்ள திட்டங்கள்`;
  if ((m = trimmed.match(/^(\d+)\s+Projects at 0% Schedule Lag$/i))) return `${m[1]} திட்டங்கள் 0% கால தாமதத்துடன்`;
  if ((m = trimmed.match(/^(\d+)\s+Projects Currently Lagging Target Milestone$/i))) return `${m[1]} திட்டங்கள் இலக்கு மைல்கல்லில் தாமதம்`;
  if ((m = trimmed.match(/^(\d+)\s+Tradesmen Active Across Sites$/i))) return `${m[1]} கைவினைஞர்கள் தளங்களில் பணியில்`;
  if ((m = trimmed.match(/^(\d+)\s+Critical Path Slippages Identified$/i))) return `${m[1]} முக்கிய பாதை தாமதங்கள் கண்டறியப்பட்டன`;
  if ((m = trimmed.match(/^(\d+\s*\/\s*\d+)\s+Won\s*(\(\d+%\))$/i))) return `${m[1]} வெற்றி ${m[2]}`;
  if ((m = trimmed.match(/^(\d+\s*\/\s*\d+)\s+Leads\s*(\(\d+%\))$/i))) return `${m[1]} வாடிக்கையாளர்கள் ${m[2]}`;
  if ((m = trimmed.match(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/i))) {
    const wd = TA_WEEKDAYS[m[1].toLowerCase()];
    const mo = TA_MONTHS[m[3].toLowerCase()];
    if (wd && mo) return `${wd}, ${m[2]} ${mo} ${m[4]}`;
  }
  if ((m = trimmed.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/i))) {
    const mo = TA_MONTHS[m[2].toLowerCase()];
    if (mo) return `${m[1]} ${mo} ${m[3]}`;
  }
  if ((m = trimmed.match(/^([₹$€£]?\s*[\d,.]+)\s*Cr$/i))) {
    return `${m[1]} கோடி`;
  }
  if ((m = trimmed.match(/^([₹$€£]?\s*[\d,.]+)\s*Lakhs?$/i))) {
    return `${m[1]} லட்சம்`;
  }
  if (/^•?\s*LIVE DB SYNCED$/i.test(trimmed)) {
    return trimmed.startsWith("•") ? "• நேரலை தரவு இணைப்பு" : "நேரலை தரவு இணைப்பு";
  }

  return null;
}

interface LanguageContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  canSwitchLanguage: boolean;
  resetLanguageOnOrgLogout: () => void;
  unlockOrganization: () => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  canSwitchLanguage: false,
  resetLanguageOnOrgLogout: () => {},
  unlockOrganization: () => {},
  t: (text: string) => text,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [language, setLanguageState] = useState<AppLanguage>("en");
  const [canSwitchLanguage, setCanSwitchLanguage] = useState<boolean>(false);
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());
  const originalPlaceholderMap = useRef<WeakMap<Element, string>>(new WeakMap());
  const originalTitleMap = useRef<WeakMap<Element, string>>(new WeakMap());
  const isApplyingRef = useRef<boolean>(false);
  const pendingQueueRef = useRef<Set<string>>(new Set());
  const attemptedDynamicRef = useRef<Set<string>>(new Set());
  const flushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTamilActiveRef = useRef<boolean>(false);

  useEffect(() => {
    loadRuntimeTaCache();
  }, []);

  const evaluateOrgState = useCallback(() => {
    if (typeof window === "undefined") return;
    const isOrgUnlocked = localStorage.getItem(ORG_UNLOCKED_KEY) === "true";
    const hasSession = Boolean(localStorage.getItem("buildcon_session"));
    const isPublicLanding = pathname === "/" && !isOrgUnlocked && !hasSession;

    if (isPublicLanding) {
      setCanSwitchLanguage(false);
      setLanguageState("en");
    } else {
      const allowed = isOrgUnlocked || hasSession;
      setCanSwitchLanguage(allowed);
      if (allowed) {
        const saved = localStorage.getItem(LANG_KEY);
        setLanguageState(saved === "ta" ? "ta" : "en");
      } else {
        setLanguageState("en");
      }
    }
  }, [pathname]);

  useEffect(() => {
    evaluateOrgState();
    const onStorageOrCustom = () => evaluateOrgState();
    window.addEventListener("storage", onStorageOrCustom);
    window.addEventListener("buildcon-org-state-changed", onStorageOrCustom);
    return () => {
      window.removeEventListener("storage", onStorageOrCustom);
      window.removeEventListener("buildcon-org-state-changed", onStorageOrCustom);
    };
  }, [evaluateOrgState]);

  const setLanguage = useCallback((lang: AppLanguage) => {
    if (typeof window === "undefined") return;
    const isOrgUnlocked = localStorage.getItem(ORG_UNLOCKED_KEY) === "true";
    const hasSession = Boolean(localStorage.getItem("buildcon_session"));
    if (!isOrgUnlocked && !hasSession) {
      localStorage.setItem(LANG_KEY, "en");
      setLanguageState("en");
      return;
    }
    localStorage.setItem(LANG_KEY, lang);
    setLanguageState(lang);
    window.dispatchEvent(new Event("buildcon-org-state-changed"));
  }, []);

  const unlockOrganization = useCallback(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(ORG_UNLOCKED_KEY, "true");
    setCanSwitchLanguage(true);
    const saved = localStorage.getItem(LANG_KEY);
    setLanguageState(saved === "ta" ? "ta" : "en");
    window.dispatchEvent(new Event("buildcon-org-state-changed"));
  }, []);

  const resetLanguageOnOrgLogout = useCallback(() => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(ORG_UNLOCKED_KEY);
    localStorage.setItem(LANG_KEY, "en");
    setLanguageState("en");
    setCanSwitchLanguage(false);
    window.dispatchEvent(new Event("buildcon-org-state-changed"));
  }, []);

  const t = useCallback(
    (text: string) => {
      if (language !== "ta" || !text) return text;
      return translateToTamil(text) || text;
    },
    [language]
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    loadRuntimeTaCache();

    const isTamil = language === "ta" && canSwitchLanguage;
    isTamilActiveRef.current = isTamil;

    const scheduleFlush = () => {
      if (flushTimerRef.current || pendingQueueRef.current.size === 0) return;
      flushTimerRef.current = setTimeout(async () => {
        flushTimerRef.current = null;
        if (!isTamilActiveRef.current || pendingQueueRef.current.size === 0) return;
        const batch = Array.from(pendingQueueRef.current).slice(0, 30);
        batch.forEach((item) => {
          pendingQueueRef.current.delete(item);
        });
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: batch, target: "ta" }),
          });
          if (res.ok) {
            const data = await res.json();
            const map = data?.translations;
            if (map && typeof map === "object") {
              for (const item of batch) {
                if (map[item]) {
                  attemptedDynamicRef.current.add(item);
                }
              }
              if (Object.keys(map).length > 0) {
                saveRuntimeTaCache(map);
                if (isTamilActiveRef.current) {
                  translateTree(document.body, true);
                }
              }
            }
          }
        } catch {
          // network/offline fallback: allow retry on next navigation/render
        } finally {
          if (isTamilActiveRef.current && pendingQueueRef.current.size > 0) {
            scheduleFlush();
          }
        }
      }, 60);
    };

    const enqueueDynamic = (raw: string) => {
      const clean = raw.trim();
      if (!shouldQueueForDynamicTranslation(clean)) return;
      if (runtimeTaCache[clean] || attemptedDynamicRef.current.has(clean) || pendingQueueRef.current.has(clean)) return;
      pendingQueueRef.current.add(clean);
      scheduleFlush();
    };

    const translateTextNode = (node: Text, toTamil: boolean) => {
      const parent = node.parentElement || (node.parentNode instanceof Element ? node.parentNode : null);
      if (!parent) return;
      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "CODE" || tag === "PRE" || parent.closest("[data-no-translate='true']")) {
        return;
      }

      if (!toTamil) {
        const orig = originalTextMap.current.get(node);
        if (orig !== undefined && node.data !== orig) {
          node.data = orig;
        }
        return;
      }

      if (!/[\u0B80-\u0BFF]/.test(node.data)) {
        originalTextMap.current.set(node, node.data);
      }

      const orig = originalTextMap.current.get(node) ?? node.data;
      const translated = translateToTamil(orig);
      if (translated) {
        const leading = orig.match(/^\s*/)?.[0] || "";
        const trailing = orig.match(/\s*$/)?.[0] || "";
        const nextVal = leading + translated + trailing;
        if (node.data !== nextVal) {
          node.data = nextVal;
        }
      } else {
        enqueueDynamic(orig);
      }
    };

    const translateAttributes = (root: Element, toTamil: boolean) => {
      const inputs = root.querySelectorAll("input[placeholder], textarea[placeholder]");
      inputs.forEach((el) => {
        if (el.closest("[data-no-translate='true']")) return;
        const currentPh = el.getAttribute("placeholder") || "";
        if (!toTamil) {
          const origPh = originalPlaceholderMap.current.get(el);
          if (origPh !== undefined && currentPh !== origPh) {
            el.setAttribute("placeholder", origPh);
          }
        } else {
          if (!/[\u0B80-\u0BFF]/.test(currentPh)) {
            originalPlaceholderMap.current.set(el, currentPh);
          }
          const origPh = originalPlaceholderMap.current.get(el) ?? currentPh;
          const tr = translateToTamil(origPh);
          if (tr && currentPh !== tr) {
            el.setAttribute("placeholder", tr);
          } else if (!tr) {
            enqueueDynamic(origPh);
          }
        }
      });

      const titled = root.querySelectorAll("[title]");
      titled.forEach((el) => {
        if (el.closest("[data-no-translate='true']")) return;
        const currentTitle = el.getAttribute("title") || "";
        if (!toTamil) {
          const origTitle = originalTitleMap.current.get(el);
          if (origTitle !== undefined && currentTitle !== origTitle) {
            el.setAttribute("title", origTitle);
          }
        } else {
          if (!/[\u0B80-\u0BFF]/.test(currentTitle)) {
            originalTitleMap.current.set(el, currentTitle);
          }
          const origTitle = originalTitleMap.current.get(el) ?? currentTitle;
          const tr = translateToTamil(origTitle);
          if (tr && currentTitle !== tr) {
            el.setAttribute("title", tr);
          } else if (!tr) {
            enqueueDynamic(origTitle);
          }
        }
      });
    };

    const translateTree = (root: Node, toTamil: boolean) => {
      isApplyingRef.current = true;
      try {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let current = walker.nextNode();
        while (current) {
          translateTextNode(current as Text, toTamil);
          current = walker.nextNode();
        }
        if (root instanceof Element) {
          translateAttributes(root, toTamil);
        }
      } finally {
        isApplyingRef.current = false;
      }
    };

    document.documentElement.lang = isTamil ? "ta" : "en";
    translateTree(document.body, isTamil);

    if (!isTamil) return;

    const observer = new MutationObserver((mutations) => {
      if (isApplyingRef.current) return;
      isApplyingRef.current = true;
      try {
        for (const m of mutations) {
          if (m.type === "characterData" && m.target.nodeType === Node.TEXT_NODE) {
            translateTextNode(m.target as Text, true);
          } else if (m.type === "attributes" && m.target instanceof Element) {
            translateAttributes(m.target.parentElement || m.target, true);
          } else if (m.type === "childList") {
            m.addedNodes.forEach((n) => {
              if (n.nodeType === Node.TEXT_NODE) {
                translateTextNode(n as Text, true);
              } else if (n.nodeType === Node.ELEMENT_NODE) {
                const walker = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
                let c = walker.nextNode();
                while (c) {
                  translateTextNode(c as Text, true);
                  c = walker.nextNode();
                }
                translateAttributes(n as Element, true);
              }
            });
          }
        }
      } finally {
        isApplyingRef.current = false;
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "title"],
    });
    return () => {
      observer.disconnect();
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
    };
  }, [language, canSwitchLanguage, pathname]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        canSwitchLanguage,
        resetLanguageOnOrgLogout,
        unlockOrganization,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
