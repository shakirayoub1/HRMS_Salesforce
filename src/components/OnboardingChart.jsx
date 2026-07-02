import React, { useState } from "react";

export default function OnboardingChart({ onboarding }) {
  const [hoveredItem, setHoveredItem] = useState(null);

  const avgProgress = Math.round(
    onboarding.reduce((sum, item) => sum + item.progress, 0) / (onboarding.length || 1)
  );

  const completedCount = onboarding.filter((item) => item.progress === 100).length;
  const inProgressCount = onboarding.filter((item) => item.progress > 0 && item.progress < 100).length;
  const notStartedCount = onboarding.filter((item) => item.progress === 0).length;

  const getProgressColor = (progress) => {
    if (progress === 100) return "from-emerald-500 to-green-500";
    if (progress >= 75) return "from-sky-500 to-cyan-500";
    if (progress >= 50) return "from-amber-500 to-orange-500";
    return "from-rose-500 to-red-500";
  };

  const getProgressStatus = (progress) => {
    if (progress === 100) return "Completed";
    if (progress >= 75) return "Almost Done";
    if (progress >= 50) return "In Progress";
    if (progress > 0) return "Started";
    return "Not Started";
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg shadow-slate-200/50">
      <div className="mb-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Onboarding Progress</h2>
            <p className="mt-1 text-sm font-medium text-slate-600">New hires progression tracking</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-sky-100 px-4 py-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">avg progress</p>
            <p className="mt-1 text-2xl font-bold text-sky-600">{avgProgress}%</p>
          </div>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Completed</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{completedCount}</p>
          <p className="mt-1 text-xs text-emerald-600">{onboarding.length > 0 ? Math.round((completedCount / onboarding.length) * 100) : 0}% of hires</p>
        </div>
        <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200">
          <p className="text-sm font-semibold text-amber-700 uppercase tracking-wide">In Progress</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">{inProgressCount}</p>
          <p className="mt-1 text-xs text-amber-600">{onboarding.length > 0 ? Math.round((inProgressCount / onboarding.length) * 100) : 0}% of hires</p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-4 border border-slate-300">
          <p className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Not Started</p>
          <p className="mt-2 text-3xl font-bold text-slate-600">{notStartedCount}</p>
          <p className="mt-1 text-xs text-slate-600">{onboarding.length > 0 ? Math.round((notStartedCount / onboarding.length) * 100) : 0}% of hires</p>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-600">Individual Progress</p>
        {onboarding.map((item, idx) => {
          const isHovered = hoveredItem === idx;
          const progressColor = getProgressColor(item.progress);
          const status = getProgressStatus(item.progress);

          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredItem(idx)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`rounded-2xl border border-slate-200 p-4 transition-all duration-300 ${
                isHovered ? "bg-slate-100 shadow-lg shadow-slate-300/30 border-slate-300" : "bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold text-white transition-all ${
                      item.progress === 100
                        ? "bg-emerald-500"
                        : item.progress >= 75
                        ? "bg-sky-500"
                        : item.progress >= 50
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}>
                      {status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{item.role}</p>
                </div>
                <div className={`text-right transition-all duration-300 ${isHovered ? "scale-110 origin-top-right" : ""}`}>
                  <p className="text-2xl font-bold text-slate-900">{item.progress}%</p>
                  <p className="text-xs font-medium text-slate-500">complete</p>
                </div>
              </div>

              <div className={`h-3 overflow-hidden rounded-full bg-slate-200 transition-all duration-300 ${isHovered ? "h-4 shadow-md shadow-slate-300/50" : ""}`}>
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${progressColor} transition-all duration-500`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
