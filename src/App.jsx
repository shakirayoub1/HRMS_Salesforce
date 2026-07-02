import React, { useEffect, useState } from "react";
import { employeeList, leaveRequests, onboardingList, policyList } from "./data/mockData";
import { normalizeDashboardData } from "./services/salesforceApi";
import StatCard from "./components/StatCard";
import TrendChart from "./components/TrendChart";
import BarChart from "./components/BarChart";
import DonutChart from "./components/DonutChart";
import EmployeeTable from "./components/EmployeeTable";
import LeaveRequestsPanel from "./components/LeaveRequestsPanel";
import OnboardingPanel from "./components/OnboardingPanel";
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
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">HRMS 360</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">HR 360 Enterprise Dashboard</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                Visualize HR metrics, onboarding, leave pipelines, and policy readiness in a modern admin experience.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700 shadow-sm shadow-sky-200/60">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">↑</span>
                    <span>12% onboarding growth</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-sm shadow-emerald-200/60">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">✔</span>
                    <span>8 hires approved</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 shadow-sm shadow-violet-200/60">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">⚙</span>
                    <span>95% compliance uptime</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-flow-col sm:auto-cols-max">
              <button onClick={() => openNewEmployee(true)} className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-700 hover:to-indigo-700">
                Add Employee
              </button>
              <button className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                New Leave Request
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} {...item} />
          ))}
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-3">
          <TrendChart
            title="Employees Onboarded"
            subtitle="Last 8 weeks"
            value={String(data.employees.length)}
            data={chartData.employeeGrowth}
          />
          <TrendChart
            title="Leave Requests"
            subtitle="Weekly trend"
            value={String(data.leaveRequests.length)}
            data={chartData.leaveTrend}
          />
          <TrendChart
            title="Onboarding Flow"
            subtitle="New joiners"
            value={String(data.onboardings.length)}
            data={chartData.onboardingFlow}
          />
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-3">
          <BarChart
            title="Attendance Split"
            subtitle="Current week attendance"
            data={chartData.attendanceSegments}
          />
          <DonutChart
            title="Compliance Coverage"
            subtitle="Policy & audit readiness"
            segments={chartData.complianceSegments}
          />
          <div className="xl:col-span-3">
            <EmployeeTable employees={data.employees} />
          </div>
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <LeaveRequestsPanel requests={data.leaveRequests} />
          </div>
          <div>
            <OnboardingPanel onboarding={data.onboardings} />
          </div>
        </section>

        <section className="mt-8">
          <PolicyPanel policies={data.policies} />
        </section>
      </div>
    </div>
  );
}

export default App;
