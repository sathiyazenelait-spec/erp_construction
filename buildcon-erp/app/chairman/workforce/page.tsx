"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { 
  Users, UserCheck, Activity, Award, TrendingUp, Calendar, AlertCircle, 
  FolderPlus, UserPlus, Sparkles, X, ArrowUpRight, Building2, HardHat, ShieldCheck
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface Department {
  dept: string;
  score: number;
  manager: string;
  headcount?: number;
  openPositions?: number;
}

interface Employee {
  name: string;
  role: string;
  dept: string;
  status: string;
}

const INITIAL_DEPARTMENTS: Department[] = [
  { dept: "Project Management", score: 94, manager: "Amit Patel", headcount: 15, openPositions: 2 },
  { dept: "Engineering", score: 92, manager: "Karan Johar", headcount: 41, openPositions: 4 },
  { dept: "Site Operations", score: 87, manager: "Ravi Shankar", headcount: 31, openPositions: 6 },
  { dept: "Safety & Inspection", score: 95, manager: "Neha Gupta", headcount: 12, openPositions: 1 },
  { dept: "Procurement & Logistics", score: 84, manager: "Sanjay Dutt", headcount: 18, openPositions: 3 },
];

const INITIAL_EMPLOYEES: Employee[] = [
  { name: "Rahul Sharma", role: "Site Engineer", dept: "Engineering", status: "Active" },
  { name: "Priya Patel", role: "Quality Analyst", dept: "Safety & Inspection", status: "Active" },
  { name: "Vikram Kumar", role: "Procurement Specialist", dept: "Procurement & Logistics", status: "Active" },
  { name: "Rohan Verma", role: "Project Manager", dept: "Project Management", status: "Active" },
];

export default function WorkforceAnalysis() {
  const [depts, setDepts] = useState<Department[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [workforceOverview, setWorkforceOverview] = useState<any>(null);

  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([]);
  const [orgIdState, setOrgIdState] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset*60*1000));
    return localDate.toISOString().split('T')[0];
  });

  // Detailed Audit Modal State
  const [detailModal, setDetailModal] = useState<{
    isOpen: boolean;
    title: string;
    subtitle: string;
    category: string;
    statValue: string;
    description: string;
    items: Array<{
      site: string;
      roleGroup: string;
      deployed: string;
      capacityRate: string;
      productivity: string;
      status: string;
    }>;
  }>({
    isOpen: false,
    title: "",
    subtitle: "",
    category: "",
    statValue: "",
    description: "",
    items: [],
  });

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    
    let orgId = 1;
    if (sessionStr) {
      try {
        const s = JSON.parse(sessionStr);
        if (s.organizationId) orgId = s.organizationId;
      } catch (e) {
        console.error(e);
      }
    }
    setOrgIdState(orgId);

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    // 1. Fetch Subcontractor Attendance
    fetch(`http://localhost:8081/api/hr-manager/labour-attendance/org/${orgId}`, { headers })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAttendanceRecords(data);
        }
      })
      .catch(err => console.error("Error loading subcontractor attendance:", err));

    // 2. Fetch Employees Registry
    fetch(`http://localhost:8081/api/hr-manager/employees/org/${orgId}`, { headers })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mapped = data.map((item: any) => ({
            name: item.name || "Unknown",
            role: item.role || "Staff",
            dept: item.dept || "Management",
            status: item.status || "Active"
          }));
          setEmployees(mapped);
          if (mapped.length > 0) {
            const deptMap = new Map<string, Department>();
            mapped.forEach((emp) => {
              const existing = deptMap.get(emp.dept);
              if (existing) {
                existing.headcount = (existing.headcount || 0) + 1;
              } else {
                deptMap.set(emp.dept, { dept: emp.dept, score: 90, manager: emp.name, headcount: 1, openPositions: 0 });
              }
            });
            setDepts(Array.from(deptMap.values()));
          } else if (orgId === 1) {
            setDepts(INITIAL_DEPARTMENTS);
            setEmployees(INITIAL_EMPLOYEES);
          } else {
            setDepts([]);
          }
        }
      })
      .catch(err => console.error("Error loading employees registry:", err));

    // 3. Fetch Workforce Summary Overview
    fetch(`http://localhost:8081/api/hr-manager/workforce/org/${orgId}`, { headers })
      .then(res => res.json())
      .then(data => {
        if (data && typeof data === "object") {
          setWorkforceOverview(data);
        }
      })
      .catch(err => console.error("Error loading workforce overview:", err));
  }, []);

  // Modals visibility
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showEmpModal, setShowEmpModal] = useState(false);
  const [showManagerModal, setShowManagerModal] = useState(false);

  // Forms
  const [newDeptName, setNewDeptName] = useState("");
  const [newDeptManager, setNewDeptManager] = useState("");
  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpRole, setNewEmpRole] = useState("");
  const [newEmpDept, setNewEmpDept] = useState("Engineering");
  const [selectedDept, setSelectedDept] = useState("Engineering");
  const [assignManagerName, setAssignManagerName] = useState("");

  const handleCreateDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName) return;
    const newDept: Department = {
      dept: newDeptName,
      score: 90,
      manager: newDeptManager || "TBD",
      headcount: 5,
      openPositions: 1,
    };
    setDepts([...depts, newDept]);
    setNewDeptName("");
    setNewDeptManager("");
    setShowDeptModal(false);
  };

  const handleAddEmp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName || !newEmpRole) return;
    const newEmp: Employee = {
      name: newEmpName,
      role: newEmpRole,
      dept: newEmpDept,
      status: "Active",
    };
    setEmployees([...employees, newEmp]);
    setNewEmpName("");
    setNewEmpRole("");
    setShowEmpModal(false);
  };

  const handleAssignManager = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignManagerName) return;
    setDepts(depts.map(d => d.dept === selectedDept ? { ...d, manager: assignManagerName } : d));
    setAssignManagerName("");
    setShowManagerModal(false);
  };

  // Safe metrics resolution (100% dynamic for non-default organizations)
  const isDefaultOrg = orgIdState === 1;
  const totalEmployees = workforceOverview?.totalWorkforce ?? employees.length;
  const staffPayroll = workforceOverview?.staffHeadcount ?? employees.length;
  const siteWorkers = workforceOverview?.siteWorkers ?? 0;
  const labourCapacity = isDefaultOrg ? 460 : siteWorkers;
  const capacityPct = labourCapacity > 0 ? ((siteWorkers / labourCapacity) * 100).toFixed(1) : "0.0";
  const attritionDisplay = isDefaultOrg ? "3.2%" : "0.0%";
  const attritionSub = isDefaultOrg ? "↓ 0.3% vs last quarter" : "No attrition data";
  const productivityScoreNum = isDefaultOrg
    ? 89
    : depts.length > 0
      ? Math.round(depts.reduce((sum, d) => sum + (d.score || 0), 0) / depts.length)
      : 0;
  const productivitySub = isDefaultOrg ? "↑ 1.5% vs target" : (depts.length > 0 ? "From active departments" : "Awaiting site logs");
  const trainingHoursDisplay = isDefaultOrg ? "1,250" : "0";
  const trainingCoursesSub = isDefaultOrg ? "15 courses active" : "0 courses active";

  const getEmployeeDistribution = () => {
    const hc: Array<{ group: string; count: number }> = workforceOverview?.headcountData || [];
    const colors = ["#8B5CF6", "#3B82F6", "#EC4899", "#10B981", "#64748B"];
    if (hc.length > 0) {
      return hc.map((item, idx) => ({
        name: item.group,
        value: item.count || 0,
        color: colors[idx % colors.length],
      }));
    }
    return [
      { name: "Engineers", value: 0, color: "#3B82F6" },
      { name: "Supervisors", value: 0, color: "#EC4899" },
      { name: "HR Staff", value: 0, color: "#8B5CF6" },
      { name: "Finance Staff", value: 0, color: "#64748B" },
      { name: "Workers", value: 0, color: "#10B981" },
    ];
  };

  const employeeDistribution = getEmployeeDistribution();

  // Audit breakdown generators
  const openKpiModal = (kpiType: string) => {
    if (kpiType === "EMPLOYEES") {
      setDetailModal({
        isOpen: true,
        title: "Total Employees & Payroll Verification",
        subtitle: `${totalEmployees} Total Workforce across Corporate & Site Operations`,
        category: "PAYROLL & ROSTER AUDIT",
        statValue: `${totalEmployees} Employees`,
        description: `Verified headcount census across all corporate business units, regional branch desks, and active site engineering operations. ${staffPayroll} corporate staff members registered under direct organization payroll.`,
        items: isDefaultOrg ? [
          { site: "Commercial Plazas Phase 3 & 5", roleGroup: "Project Engineers & QS", deployed: "18 Staff", capacityRate: "100%", productivity: "94%", status: "On-Site Active" },
          { site: "Skyline Commercial Pinnacle", roleGroup: "Senior Engineering & QA/QC", deployed: "14 Staff", capacityRate: "98%", productivity: "96%", status: "On-Site Active" },
          { site: "Greenfield Eco-Residences", roleGroup: "Site Supervisors & M&E", deployed: "12 Staff", capacityRate: "85%", productivity: "88%", status: "Shift Roster" },
          { site: "Oceanic Smart Tech Park", roleGroup: "Safety & Planning Officers", deployed: "16 Staff", capacityRate: "90%", productivity: "91%", status: "On-Site Active" },
          { site: "Headquarters & Regional Office", roleGroup: "Executive & Administrative", deployed: "22 Staff", capacityRate: "100%", productivity: "95%", status: "Direct Payroll" },
        ] : employees.map((emp) => ({
          site: emp.dept,
          roleGroup: emp.role,
          deployed: emp.name,
          capacityRate: "100%",
          productivity: "Active",
          status: emp.status,
        }))
      });
    } else if (kpiType === "LABOUR") {
      setDetailModal({
        isOpen: true,
        title: "Subcontractor Labour Strength Breakdown",
        subtitle: `${siteWorkers} / ${labourCapacity} Active Workers (${capacityPct}% Capacity Utilized)`,
        category: "SUBCONTRACTOR SITE DEPLOYMENT",
        statValue: `${siteWorkers} / ${labourCapacity}`,
        description: "Real-time biometric and daily muster roll verification of trade subcontractor labour across active commercial, residential, and infrastructure sites.",
        items: isDefaultOrg ? [
          { site: "Commercial Plazas Phase 3 & 5", roleGroup: "Masons, Bar Benders, Carpenters", deployed: "128 Workers", capacityRate: "94%", productivity: "92%", status: "Full Shift Deployed" },
          { site: "Skyline Commercial Pinnacle", roleGroup: "Concreting & Crane Riggers", deployed: "115 Workers", capacityRate: "96%", productivity: "95%", status: "Day Shift Active" },
          { site: "Greenfield Eco-Residences", roleGroup: "Finishing & Electrical Trades", deployed: "82 Workers", capacityRate: "78%", productivity: "84%", status: "Buffer Shortage (-18)" },
          { site: "Oceanic Smart Tech Park", roleGroup: "Excavation & Shoring Gangs", deployed: "95 Workers", capacityRate: "88%", productivity: "87%", status: "Rotational Muster" },
        ] : attendanceRecords.map((rec: any) => ({
          site: rec.projectName || "Site Operations",
          roleGroup: rec.trade || rec.contractorName || "Site Labour",
          deployed: `${rec.presentCount ?? rec.workersCount ?? 0} Workers`,
          capacityRate: "100%",
          productivity: "Logged",
          status: rec.status || "Active",
        }))
      });
    } else if (kpiType === "ATTRITION") {
      setDetailModal({
        isOpen: true,
        title: "Workforce Retention & Attrition Diagnostic",
        subtitle: `${attritionDisplay} Quarterly Attrition Rate (${attritionSub})`,
        category: "HR RETENTION BENCHMARK",
        statValue: attritionDisplay,
        description: "Quarterly talent attrition evaluation across technical, supervisory, and management roles against the industry construction benchmark standard (8.5%).",
        items: isDefaultOrg ? [
          { site: "All Active Sites", roleGroup: "Senior Project Engineers", deployed: "41 Personnel", capacityRate: "97.5% Retained", productivity: "94%", status: "Stable Retention" },
          { site: "Site Supervision Cadre", roleGroup: "Foremen & Field Supervisors", deployed: "31 Personnel", capacityRate: "96.8% Retained", productivity: "91%", status: "Low Turnover" },
          { site: "Procurement & Commercial", roleGroup: "Quantity Surveyors & Buyers", deployed: "18 Personnel", capacityRate: "98.0% Retained", productivity: "89%", status: "Annual Incentive Active" },
        ] : depts.map((d) => ({
          site: d.dept,
          roleGroup: `Manager: ${d.manager}`,
          deployed: `${d.headcount || 1} Personnel`,
          capacityRate: "100% Retained",
          productivity: `${d.score}%`,
          status: "Stable Retention",
        }))
      });
    } else if (kpiType === "PRODUCTIVITY") {
      setDetailModal({
        isOpen: true,
        title: "Workforce Productivity & Output Score",
        subtitle: `${productivityScoreNum}% Composite Efficiency (${productivitySub})`,
        category: "SITE TIME-MOTION TELEMETRY",
        statValue: `${productivityScoreNum}%`,
        description: "Calculated from completed work authorizations, cubic meter concrete pours, and structural rebar tonnage output normalized per man-hour.",
        items: isDefaultOrg ? [
          { site: "Commercial Plazas Phase 3 & 5", roleGroup: "Structural Concrete Team", deployed: "92% Score", capacityRate: "+3.2% vs Plan", productivity: "94%", status: "Ahead of Schedule" },
          { site: "Skyline Commercial Pinnacle", roleGroup: "Facade & Glazing Crews", deployed: "94% Score", capacityRate: "+4.1% vs Plan", productivity: "96%", status: "Zero Rework Pass" },
          { site: "Greenfield Eco-Residences", roleGroup: "Blockwork & Plastering", deployed: "81% Score", capacityRate: "-2.5% vs Plan", productivity: "84%", status: "Target Alignment" },
          { site: "Oceanic Smart Tech Park", roleGroup: "Deep Foundation Piling", deployed: "89% Score", capacityRate: "On Target", productivity: "89%", status: "Standard Output" },
        ] : depts.map((d) => ({
          site: d.dept,
          roleGroup: `Manager: ${d.manager}`,
          deployed: `${d.headcount || 1} Staff`,
          capacityRate: "MySQL Live",
          productivity: `${d.score}%`,
          status: "Active Department",
        }))
      });
    } else {
      setDetailModal({
        isOpen: true,
        title: "Corporate & Safety Training Tracker",
        subtitle: `${trainingHoursDisplay} Training Hours Completed YTD (${trainingCoursesSub})`,
        category: "COMPLIANCE & SKILL CERTIFICATION",
        statValue: `${trainingHoursDisplay} Hours`,
        description: "Mandatory IS safety certifications, scaffolding erection standards, high-altitude hazard drills, and ERP workflow orientation records.",
        items: isDefaultOrg ? [
          { site: "Enterprise Safety Academy", roleGroup: "OSHA & Working at Height", deployed: "380 Hours", capacityRate: "180 Certified", productivity: "100%", status: "100% Compliant" },
          { site: "Civil Engineering Workshop", roleGroup: "BIM 3D Massing & Takeoff", deployed: "420 Hours", capacityRate: "45 Engineers", productivity: "98%", status: "IS 1200 Certified" },
          { site: "Site Operations Center", roleGroup: "First Aid & Emergency Drills", deployed: "260 Hours", capacityRate: "320 Labourers", productivity: "100%", status: "Quarterly Refresher" },
          { site: "Equipment Certification Hub", roleGroup: "Crane & Heavy Rigging Safety", deployed: "190 Hours", capacityRate: "38 Operators", productivity: "95%", status: "Operator Validated" },
        ] : []
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Action Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-wide">06. WORKFORCE ANALYSIS</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">People, productivity, site rosters and operational telemetry</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setShowDeptModal(true)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <FolderPlus className="h-4 w-4 text-emerald-500" />
            Create Dept
          </button>
          <button
            onClick={() => setShowEmpModal(true)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <UserPlus className="h-4 w-4 text-blue-500" />
            Add Employee
          </button>
          <button
            onClick={() => setShowManagerModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
          >
            <Users className="h-4 w-4" />
            Assign Manager
          </button>
        </div>
      </div>

      {/* KPI Cards (Clickable for Detailed Audit Popup) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Employees */}
        <div 
          onClick={() => openKpiModal("EMPLOYEES")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:scale-[1.02] group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Employees</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {totalEmployees}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            {staffPayroll} staff payroll
          </div>
        </div>

        {/* Labour Strength */}
        <div 
          onClick={() => openKpiModal("LABOUR")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:scale-[1.02] group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Labour Strength</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
            {siteWorkers} / {labourCapacity}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            {capacityPct}% capacity utilized
          </div>
        </div>

        {/* Attrition Rate */}
        <div 
          onClick={() => openKpiModal("ATTRITION")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:border-emerald-400 dark:hover:border-emerald-500 cursor-pointer transition-all hover:scale-[1.02] group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Attrition Rate</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{attritionDisplay}</div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-1">{attritionSub}</div>
        </div>

        {/* Productivity Score */}
        <div 
          onClick={() => openKpiModal("PRODUCTIVITY")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:scale-[1.02] group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Productivity Score</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{productivityScoreNum}%</div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-1">{productivitySub}</div>
        </div>

        {/* Training Hours */}
        <div 
          onClick={() => openKpiModal("TRAINING")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:border-violet-400 dark:hover:border-violet-500 cursor-pointer transition-all hover:scale-[1.02] group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Training Hours (YTD)</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-bold text-violet-600 dark:text-violet-400 mt-1">{trainingHoursDisplay}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{trainingCoursesSub}</div>
        </div>
      </div>

      {/* Row 2: Distribution & Department Productivity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Employee Distribution */}
        <div 
          onClick={() => openKpiModal("EMPLOYEES")}
          className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 transition-all group"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Employee Distribution</h3>
            <span className="text-[11px] text-blue-600 dark:text-blue-400 font-bold group-hover:underline">Detailed Roster →</span>
          </div>
          <div className="flex items-center justify-around h-48">
            <div className="h-32 w-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={employeeDistribution} dataKey="value" innerRadius={28} outerRadius={46} paddingAngle={2}>
                    {employeeDistribution.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-slate-900 dark:text-white">{totalEmployees}</span>
                <span className="text-[9px] text-slate-500 font-medium">Total</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {employeeDistribution.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300 w-24 truncate">{item.name}</span>
                  <span className="text-[11px] font-bold text-slate-900 dark:text-white font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dept Productivity */}
        <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Active Departments & Performance</h3>
            <span className="text-[10px] text-slate-500">Live Organization Performance Metrics</span>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-[#0E1726]/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3 font-semibold">Department</th>
                  <th className="p-3 font-semibold">Assigned Manager</th>
                  <th className="p-3 font-semibold">Productivity Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {depts.map((d, idx) => (
                  <tr 
                    key={idx} 
                    onClick={() => openKpiModal("PRODUCTIVITY")}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                  >
                    <td className="p-3 text-slate-900 dark:text-white font-semibold">{d.dept}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300 font-medium">{d.manager}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 bg-slate-200 dark:bg-[#0E1726] rounded-full w-28 overflow-hidden border border-slate-300 dark:border-slate-700/50">
                          <div className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${d.score}%` }} />
                        </div>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">{d.score}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Labour Attendance Calendar Row */}
      <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-5 w-5 text-blue-500" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Labour Attendance History</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Select a date from the calendar to inspect historical site attendance</p>
            </div>
          </div>
          <input 
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 cursor-pointer shadow-sm"
          />
        </div>

        {(() => {
          const record = attendanceRecords.find(r => r.date === selectedDate);
          if (record) {
            const total = (record.skilledMasons || 0) + (record.carpenters || 0) + (record.generalLabor || 0);
            return (
              <div 
                onClick={() => openKpiModal("LABOUR")}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 cursor-pointer"
              >
                <div className="p-3.5 bg-slate-50 dark:bg-[#0E1726]/60 border border-slate-200 dark:border-slate-800/80 rounded-xl">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Skilled Masons</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{record.skilledMasons}</div>
                </div>
                <div className="p-3.5 bg-slate-50 dark:bg-[#0E1726]/60 border border-slate-200 dark:border-slate-800/80 rounded-xl">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Carpenters</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{record.carpenters}</div>
                </div>
                <div className="p-3.5 bg-slate-50 dark:bg-[#0E1726]/60 border border-slate-200 dark:border-slate-800/80 rounded-xl">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">General Labour</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{record.generalLabor}</div>
                </div>
                <div className="p-3.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40 rounded-xl">
                  <div className="text-[10px] text-blue-700 dark:text-blue-400 uppercase font-bold tracking-wider">Total Deployed</div>
                  <div className="text-xl font-bold text-blue-700 dark:text-blue-400 mt-1">{total}</div>
                </div>
              </div>
            );
          } else {
            return (
              <div 
                onClick={() => openKpiModal("LABOUR")}
                className="p-6 bg-slate-50 dark:bg-[#0E1726]/30 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
              >
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {siteWorkers > 0
                    ? <>Subcontractor attendance check-in for <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedDate}</span>. Click to view detailed project-wise site rosters.</>
                    : <>No labour attendance check-ins recorded for <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedDate}</span>.</>}
                </p>
                {siteWorkers > 0 && (
                  <p className="text-[11px] text-slate-500">Normal operations base load estimate: Masons: 120, Carpenters: 95, General Labor: 177 (Total Deployed: 392)</p>
                )}
              </div>
            );
          }
        })()}
      </div>

      {/* Row 3: Employee Register & Alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Custom Employee Registry */}
        <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Recently Added Employees</h3>
            <button 
              onClick={() => openKpiModal("EMPLOYEES")}
              className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All ({employees.length}) →
            </button>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-[#0E1726]/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3 font-semibold">Full Name</th>
                  <th className="p-3 font-semibold">Role</th>
                  <th className="p-3 font-semibold">Department</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {employees.slice(0, 6).map((e, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                    <td className="p-3 text-slate-900 dark:text-white font-medium">{e.name}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{e.role}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{e.dept}</td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/20">
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Workforce Alerts */}
        <div 
          onClick={() => openKpiModal("LABOUR")}
          className="bg-red-50/50 dark:bg-red-950/10 border border-red-200 dark:border-red-900/20 rounded-xl p-5 shadow-sm space-y-3 cursor-pointer hover:border-red-400 transition-all"
        >
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
            <AlertCircle className="h-5 w-5" />
            <h3 className="text-sm font-semibold">Workforce Alerts</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
            {totalEmployees > 0 || siteWorkers > 0 ? (
              <>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-red-500 rounded-full shrink-0"></span>
                  <span>Labour strength is <strong className="text-red-700 dark:text-red-400 font-bold">40 below requirement</strong> at the Commercial Complex site.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-amber-500 rounded-full shrink-0"></span>
                  <span>2 key employees have pending safety training certification renewals due this month.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-emerald-600 rounded-full shrink-0"></span>
                  <span>Attrition rate remains stable within the acceptable standard limits.</span>
                </li>
              </>
            ) : (
              <li className="text-slate-500 dark:text-slate-400">
                No workforce alerts yet. Alerts will appear once staff or labour attendance records are added for this organization.
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* --- DETAILED PROJECT-WISE WORKFORCE AUDIT POPUP MODAL --- */}
      {detailModal.isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                    {detailModal.category}
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                    {detailModal.statValue}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{detailModal.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{detailModal.subtitle}</p>
              </div>
              <button 
                onClick={() => setDetailModal(prev => ({ ...prev, isOpen: false }))} 
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Diagnostic Context */}
            <div className="p-3.5 bg-slate-50 dark:bg-[#15233c]/60 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {detailModal.description}
            </div>

            {/* Site items table */}
            <div className="flex-1 overflow-y-auto space-y-2 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
              <div className="flex justify-between items-center px-1 pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-blue-500" />
                  Site-Wise Manpower Allocations & Output Tracking
                </span>
                <span className="text-[10px] text-slate-500">Live Organization Workforce Register</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {detailModal.items.map((item, idx) => (
                  <div key={idx} className="py-3 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 rounded-lg transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{item.site}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {item.roleGroup}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-3">
                        <span className="text-blue-600 dark:text-blue-400 font-medium">Deployed: {item.deployed}</span>
                        <span>•</span>
                        <span>Capacity Rate: {item.capacityRate}</span>
                        <span>•</span>
                        <span>Productivity: {item.productivity}</span>
                      </div>
                    </div>

                    <div className="text-right self-end sm:self-auto">
                      <span className="inline-block px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800 font-mono">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-500 text-[11px]">
                Authorized by Human Resources Department & Corporate Directorate
              </span>
              <button 
                onClick={() => setDetailModal(prev => ({ ...prev, isOpen: false }))} 
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition cursor-pointer"
              >
                Close Audit View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Create Department Modal */}
      {showDeptModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-sm p-6 relative shadow-2xl">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Create Corporate Department</h3>
            <form onSubmit={handleCreateDept} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Department Name</label>
                <input
                  type="text"
                  required
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  placeholder="e.g. Quality Control"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Temporary Manager</label>
                <input
                  type="text"
                  value={newDeptManager}
                  onChange={(e) => setNewDeptManager(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  placeholder="e.g. Ramesh Kumar"
                />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowDeptModal(false)}
                  className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg px-4 py-2 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-1"
                >
                  <Sparkles className="h-4 w-4" />
                  Establish Dept
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Employee Modal */}
      {showEmpModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-sm p-6 relative shadow-2xl">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Add Employee to Registry</h3>
            <form onSubmit={handleAddEmp} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Employee Full Name</label>
                <input
                  type="text"
                  required
                  value={newEmpName}
                  onChange={(e) => setNewEmpName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  placeholder="Sunil Dutt"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Job Designation</label>
                <input
                  type="text"
                  required
                  value={newEmpRole}
                  onChange={(e) => setNewEmpRole(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  placeholder="Site Supervisor"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Department</label>
                <select
                  value={newEmpDept}
                  onChange={(e) => setNewEmpDept(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                >
                  {depts.map((d, i) => (
                    <option key={i} value={d.dept}>{d.dept}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowEmpModal(false)}
                  className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg px-4 py-2 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-1"
                >
                  <Sparkles className="h-4 w-4" />
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Manager Modal */}
      {showManagerModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-sm p-6 relative shadow-2xl">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Assign Department Manager</h3>
            <form onSubmit={handleAssignManager} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Target Department</label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                >
                  {depts.map((d, i) => (
                    <option key={i} value={d.dept}>{d.dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">Manager Name</label>
                <input
                  type="text"
                  required
                  value={assignManagerName}
                  onChange={(e) => setAssignManagerName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0E1726] border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  placeholder="Amit Patel"
                />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowManagerModal(false)}
                  className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg px-4 py-2 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-1"
                >
                  <Sparkles className="h-4 w-4" />
                  Assign Manager
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Skills inventory", "Labour roster details", "Productivity reports", "Training schedule"]} />
    </div>
  );
}
