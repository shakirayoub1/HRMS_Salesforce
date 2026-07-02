import React, { useState } from "react";

export default function EnhancedBarChart({ title, subtitle, data }) {
  const [hoveredBar, setHoveredBar] = useState(null);
  const maxValue = Math.max(...data.map((item) => item.value), 1);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const colorMap = {
    "Present": "from-emerald-500 to-teal-500",
    "Remote": "from-sky-500 to-cyan-500",
    "Absent": "from-orange-500 to-rose-500",
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50 transition-shadow hover:shadow-xl hover:shadow-slate-200/70">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 15v-6m6 6V7m6 8v-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">{total}%</p>
            <p className="mt-1 text-sm font-medium text-slate-600">{subtitle}</p>
          </div>
        </div>
        <div className="rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 px-4 py-2 text-xs font-bold uppercase tracking-wide text-emerald-700 shadow-sm">
          Attendance
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {data.map((item, idx) => {
          const percentage = item.value;
          const isHovered = hoveredBar === idx;
          const barColor = colorMap[item.label] || "from-slate-500 to-slate-600";

          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredBar(idx)}
              onMouseLeave={() => setHoveredBar(null)}
              className="transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className={`text-sm font-bold transition-colors ${isHovered ? "text-slate-900" : "text-slate-700"}`}>
                  {item.label}
                </span>
                <div className={`flex items-baseline gap-2 transition-all ${isHovered ? "scale-110 origin-right" : ""}`}>
                  <span className="text-2xl font-bold text-slate-900">{percentage}%</span>
                  <span className="text-xs font-medium text-slate-500">of total</span>
                </div>
              </div>
              <div className={`h-4 overflow-hidden rounded-full bg-slate-100 transition-all duration-300 ${isHovered ? "h-5 shadow-lg shadow-slate-300/50" : ""}`}>
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-300`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-4">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-3">Summary</p>
        <div className="grid grid-cols-3 gap-4">
          {data.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-bold text-slate-900">{item.value}%</p>
              <p className="text-xs font-medium text-slate-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
