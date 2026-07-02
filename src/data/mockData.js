export const stats = [
  { title: "Employees Onboarded", value: "128", delta: "+12%", subtitle: "Compared to last month" },
  { title: "Leave Requests", value: "34", delta: "+5%", subtitle: "Pending and approved" },
  { title: "Company Policies", value: "16", delta: "+3%", subtitle: "Active policies" },
  { title: "Onboarding Active", value: "7", delta: "-1%", subtitle: "New hires in progress" }
];

export const employeeList = [
  { id: "EMP-1024", name: "Mira Patel", email: "mira.patel@hrms360.com", department: "IT", designation: "Manager", status: "Active", manager: "Adrian Lane" },
  { id: "EMP-1108", name: "Jordan Smith", email: "jordan.smith@hrms360.com", department: "Finance", designation: "Analyst", status: "On Leave", manager: "Elena Cruz" },
  { id: "EMP-1172", name: "Priya Singh", email: "priya.singh@hrms360.com", department: "HR", designation: "Executive", status: "Active", manager: "Mira Patel" },
  { id: "EMP-1219", name: "Liam Brooks", email: "liam.brooks@hrms360.com", department: "Operations", designation: "Director", status: "Active", manager: "Sara Green" },
  { id: "EMP-1247", name: "Noah Cheng", email: "noah.cheng@hrms360.com", department: "Sales", designation: "Analyst", status: "Resigned", manager: "Priya Singh" }
];

export const leaveRequests = [
  { id: "LR-3001", employee: "Jordan Smith", type: "Annual Leave", period: "Jun 15 - Jun 19", status: "Pending" },
  { id: "LR-3002", employee: "Olivia Turner", type: "Sick Leave", period: "Jun 20 - Jun 21", status: "Approved" },
  { id: "LR-3003", employee: "Mia Lopez", type: "Casual Leave", period: "Jun 23 - Jun 24", status: "Rejected" }
];

export const onboardingList = [
  { id: "OB-4082", name: "Ayesha Khan", role: "HR Executive", progress: 90 },
  { id: "OB-4087", name: "Daniel Kim", role: "IT Analyst", progress: 60 },
  { id: "OB-4093", name: "Mina Cho", role: "Sales Coordinator", progress: 100 }
];

export const policyList = [
  { category: "Data Security", effectiveDate: "2026-07-01", active: true },
  { category: "Attendance Policy", effectiveDate: "2026-08-01", active: false },
  { category: "Remote Work", effectiveDate: "2026-09-10", active: true }
];

export const chartData = {
  employeeGrowth: [12, 18, 20, 27, 32, 40, 48, 52],
  leaveTrend: [3, 4, 2, 6, 5, 7, 9, 8],
  onboardingFlow: [5, 6, 8, 9, 7, 8, 10, 7],
  complianceSegments: [
    { label: "Training", value: 45, color: "#38bdf8" },
    { label: "Audits", value: 30, color: "#a78bfa" },
    { label: "Policies", value: 25, color: "#22c55e" }
  ],
  attendanceSegments: [
    { label: "Present", value: 74, color: "#10b981" },
    { label: "Remote", value: 14, color: "#38bdf8" },
    { label: "Absent", value: 12, color: "#f97316" }
  ]
};

export const badgeClass = (status) => {
  if (status === "Active") return "bg-emerald-100 text-emerald-700";
  if (status === "On Leave") return "bg-amber-100 text-amber-700";
  if (status === "Approved") return "bg-emerald-100 text-emerald-700";
  if (status === "Rejected") return "bg-rose-100 text-rose-700";
  if (status === "Pending") return "bg-amber-100 text-amber-800 ring-1 ring-amber-200";
  if (status === "In Progress") return "bg-sky-100 text-sky-700 ring-1 ring-sky-200";
  if (status === "Draft" || status === "New") return "bg-slate-100 text-slate-600 ring-1 ring-slate-200";
  return "bg-slate-100 text-slate-600";
};
