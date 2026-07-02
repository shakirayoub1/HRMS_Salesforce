const formatDateRange = (start, end) => {
  const format = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : date.toLocaleDateString();
  };

  const startText = format(start);
  const endText = format(end);

  if (startText && endText) return `${startText} - ${endText}`;
  return startText || endText || "";
};

const booleanToNumber = (value) => (value === true || value === "true" || value === "True" ? 1 : 0);

const computeOnboardingProgress = (item) => {
  const fields = [
    item.HR_Forms_Completed__c,
    item.Laptop_Assigned__c,
    item.Email_Created__c,
    item.Salesforce_Access__c,
    item.ID_Card_Issued__c,
    item.Buddy_Assigned__c,
  ];
  const completed = fields.reduce((total, value) => total + booleanToNumber(value), 0);
  return Math.round((completed / fields.length) * 100);
};

const normalizeEmployee = (row) => ({
  id: row.Id,
  name: row.Name || (row.Employee__c?.Name ?? row.Employee__c ?? "Unknown"),
  email: row.Email__c || "",
  department: row.Department__c || "",
  designation: row.Designation__c || "",
  status: row.Employment_Status__c || "Unknown",
  manager: row.Manager__c || "N/A",
});

const normalizeLeaveRequest = (row, employeeLookup = {}) => ({
  id: row.Id,
  employee:
    row.Employee__r?.Name ||
    (typeof row.Employee__c === "string" ? employeeLookup[row.Employee__c] || row.Employee__c : row.Employee__c?.Name) ||
    "Unknown",
  type: row.Leave_Type__c || "",
  period: formatDateRange(row.Start_Date__c, row.End_Date__c),
  status: row.Status__c || "Unknown",
  reason: row.Reason__c || "",
  appliedDate: row.Applied_Date__c || "",
});

const normalizeOnboarding = (row, employeeLookup = {}) => ({
  id: row.Id,
  name:
    row.Employee__r?.Name ||
    (typeof row.Employee__c === "string" ? employeeLookup[row.Employee__c] || row.Employee__c : row.Employee__c?.Name) ||
    "New hire",
  role: row.Status__c || "Onboarding",
  progress: computeOnboardingProgress(row),
});

const normalizePolicy = (row) => ({
  category: row.Policy_Category__c || "General",
  effectiveDate: row.Effective_Date__c || "TBD",
  active: !!row.Active__c,
});

const getCollection = (source, keys) => {
  for (const key of keys) {
    const value = source?.[key];
    if (Array.isArray(value)) return value;
    if (value?.records && Array.isArray(value.records)) return value.records;
  }

  return [];
};

export const normalizeDashboardData = (payload) => {
  const source = payload?.data ?? payload?.records ?? payload;

  const employees = getCollection(source, ["employees", "Employee__c", "items"]);
  const leaveRequests = getCollection(source, ["leaveRequests", "Leave_Request__c"]);
  const onboardings = getCollection(source, ["onboardings", "Onboarding__c"]);
  const policies = getCollection(source, ["policies", "Company_Policy__c"]);

  const normalizedEmployees = Array.isArray(employees) ? employees.map(normalizeEmployee) : [];
  const employeeLookup = Object.fromEntries(normalizedEmployees.map((employee) => [employee.id, employee.name]));

  return {
    employees: normalizedEmployees,
    leaveRequests: Array.isArray(leaveRequests) ? leaveRequests.map((entry) => normalizeLeaveRequest(entry, employeeLookup)) : [],
    onboardings: Array.isArray(onboardings) ? onboardings.map((entry) => normalizeOnboarding(entry, employeeLookup)) : [],
    policies: Array.isArray(policies) ? policies.map(normalizePolicy) : [],
    summary: payload?.summary ?? {},
  };
};
