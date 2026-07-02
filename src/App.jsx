import React, { useEffect, useState } from "react";
import { employeeList, leaveRequests, onboardingList, policyList } from "./data/mockData";
import { normalizeDashboardData } from "./services/salesforceApi";
import StatCard from "./components/StatCard";
import EnhancedBarChart from "./components/EnhancedBarChart";
import EnhancedDonutChart from "./components/EnhancedDonutChart";
import OnboardingChart from "./components/OnboardingChart";
import EmployeeTable from "./components/EmployeeTable";
import LeaveRequestsPanel from "./components/LeaveRequestsPanel";
import PolicyPanel from "./components/PolicyPanel";

const buildMockDashboardData = () => ({
  employees: employeeList,
  leaveRequests,
  onboardings: onboardingList,
  policies: policyList,
  summary: {
    employeesOnboarded: employeeList.length,
    leaveRequests: leaveRequests.length,
    activePolicies: policyList.filter((policy) => policy.active).length,
    onboardingActive: onboardingList.length,
  },
});

const buildTimeSeries = (items, dateField, buckets = 8) => {
  const dates = (items || [])
    .map((item) => {
      const value = item?.[dateField];
      const date = value ? new Date(value) : null;
      return date && !isNaN(date.getTime()) ? date : null;
    })
    .filter(Boolean)
    .sort((a, b) => a - b);

  if (!dates.length) {
    return Array.from({ length: buckets }, () => 0);
  }

  const latest = dates[dates.length - 1];
  const start = new Date(latest);
  start.setMonth(start.getMonth() - (buckets - 1));
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  const series = Array.from({ length: buckets }, () => 0);

  dates.forEach((date) => {
    const offset = (date.getFullYear() - start.getFullYear()) * 12 + (date.getMonth() - start.getMonth());
    if (offset >= 0 && offset < buckets) {
      series[offset] += 1;
    }
  });

  return series;
};

const deriveStats = (data) => {
  const employeesOnboarded = data.summary?.employeesOnboarded ?? data.employees.length;
  const leaveCount = data.summary?.leaveRequests ?? data.leaveRequests.length;
  const activePolicies = data.summary?.activePolicies ?? data.policies.filter((policy) => policy.active).length;
  const onboardingActive = data.summary?.onboardingActive ?? data.onboardings.length;

  return [
    { title: "Employees Onboarded", value: `${employeesOnboarded}`, delta: "+0%", subtitle: "Compared to last month" },
    { title: "Leave Requests", value: `${leaveCount}`, delta: "+0%", subtitle: "Pending and approved" },
    { title: "Company Policies", value: `${data.policies.length}`, delta: "+0%", subtitle: "Active policies" },
    { title: "Onboarding Active", value: `${onboardingActive}`, delta: "+0%", subtitle: "New hires in progress" },
  ];
};

const deriveChartData = (data) => {
  const employeeGrowth = buildTimeSeries(data.employees, "Joining_Date__c");
  const leaveTrend = buildTimeSeries(data.leaveRequests, "Applied_Date__c");
  const onboardingFlow = buildTimeSeries(data.onboardings, "Joining_Date__c");

  const statusCounts = (data.employees || []).reduce(
    (counts, employee) => {
      const status = (employee.status || "").toLowerCase();
      if (status.includes("active")) counts.present += 1;
      else if (status.includes("leave")) counts.remote += 1;
      else counts.absent += 1;
      return counts;
    },
    { present: 0, remote: 0, absent: 0 }
  );

  const complianceSegments = [
    { label: "Active Policies", value: data.policies.filter((policy) => policy.active).length, color: "#22c55e" },
    { label: "Inactive Policies", value: data.policies.filter((policy) => !policy.active).length, color: "#a78bfa" },
    { label: "Onboarding", value: data.onboardings.length, color: "#38bdf8" },
  ];

  const attendanceSegments = [
    { label: "Present", value: statusCounts.present, color: "#10b981" },
    { label: "Remote", value: statusCounts.remote, color: "#38bdf8" },
    { label: "Absent", value: statusCounts.absent, color: "#f97316" },
  ];

  return { employeeGrowth, leaveTrend, onboardingFlow, complianceSegments, attendanceSegments };
};

function App() {
  const [dashboard, setDashboard] = useState(null);
  const openNewEmployee = (openInNewTab = true) => {
    const path = "/lightning/o/Employee__c/new";
    const origin = typeof window !== "undefined" && window.location && window.location.origin ? window.location.origin : "";

    // Prefer an explicit SF base URL when running locally. You can set `window.SF_BASE_URL`
    // in your local index.html or in the VF page. Example: window.SF_BASE_URL = 'https://your-domain.my.salesforce.com'
    const sfBase = (typeof window !== "undefined" && window.SF_BASE_URL)
      || (origin.includes("localhost") ? "https://protivitiindiamember--c.vf.force.com" : origin);

    const url = sfBase ? `${sfBase}${path}` : path;

    // Prefer opening in a new tab so the dashboard stays available.
    if (openInNewTab) {
      window.open(url, "_blank", "noopener");
    } else {
      window.location.href = url;
    }
  };

useEffect(() => {

    console.log("========== APP START ==========");
    console.log("INITIAL_DATA", window.INITIAL_DATA);
    console.log("Employees", window.INITIAL_DATA?.employees);
    console.log("Leave", window.INITIAL_DATA?.leaveRequests);
    console.log("Onboarding", window.INITIAL_DATA?.onboardings);
    console.log("Policies", window.INITIAL_DATA?.policies);

    if (window.INITIAL_DATA) {

        const normalized = normalizeDashboardData(window.INITIAL_DATA);

        console.log("Normalized", normalized);

        setDashboard(normalized);

    } else {

        console.log("Using Mock Data");

        setDashboard(normalizeDashboardData(buildMockDashboardData()));

    }

}, []);

  const data = dashboard ?? buildMockDashboardData();
  const stats = deriveStats(data);
  const chartData = deriveChartData(data);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-2xl shadow-slate-300/20 backdrop-blur-sm">
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">HRMS 360 Enterprise</p>
              <h1 className="mt-3 text-5xl font-black text-slate-900 tracking-tight">HR 360 Dashboard</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 font-medium">
                Comprehensive HR management platform providing real-time insights into employee onboarding, leave management, compliance, and organizational performance.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="group rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-sky-100/50 px-5 py-4 shadow-sm hover:shadow-md transition-all hover:border-sky-300">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-200 text-sky-700 font-bold text-lg group-hover:scale-110 transition-transform">↑</span>
                    <span className="text-sm font-bold text-slate-700">12% onboarding growth</span>
                  </div>
                </div>
                <div className="group rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/50 px-5 py-4 shadow-sm hover:shadow-md transition-all hover:border-emerald-300">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-200 text-emerald-700 font-bold text-lg group-hover:scale-110 transition-transform">✓</span>
                    <span className="text-sm font-bold text-slate-700">8 hires approved</span>
                  </div>
                </div>
                <div className="group rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-violet-100/50 px-5 py-4 shadow-sm hover:shadow-md transition-all hover:border-violet-300">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-200 text-violet-700 font-bold text-lg group-hover:scale-110 transition-transform">⚙</span>
                    <span className="text-sm font-bold text-slate-700">95% compliance uptime</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:grid-flow-col sm:auto-cols-max lg:flex-row">
              <button onClick={() => openNewEmployee(true)} className="group rounded-2xl bg-gradient-to-r from-sky-600 via-indigo-600 to-indigo-700 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-sky-600/30 transition-all hover:shadow-2xl hover:shadow-sky-600/40 hover:-translate-y-0.5 active:translate-y-0">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Employee
                </span>
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} {...item} />
          ))}
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-2">
          <EnhancedBarChart
            title="Attendance Split"
            subtitle="Current week attendance"
            data={chartData.attendanceSegments}
          />
          <EnhancedDonutChart
            title="Compliance Coverage"
            subtitle="Policy & audit readiness"
            segments={chartData.complianceSegments}
          />
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-1">
          <EmployeeTable employees={data.employees} />
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-2">
          <OnboardingChart onboarding={data.onboardings} />
          <LeaveRequestsPanel requests={data.leaveRequests} />
        </section>

        <section className="mt-8">
          <PolicyPanel policies={data.policies} />
        </section>
      </div>
    </div>
  );
}

export default App;
