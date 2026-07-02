import React from "react";

export default function StatCard({ title, value, delta, subtitle }) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-lg shadow-slate-200/50 transition-all hover:shadow-xl hover:shadow-slate-300/60 hover:border-slate-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/30 group-hover:scale-110 transition-transform">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 16h4l2-4 4 4 4-8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20h16" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</p>
            <p className="mt-3 text-4xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{value}</p>
          </div>
        </div>
        <span className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${delta.includes("-") ? "bg-rose-100 text-rose-700 group-hover:bg-rose-200" : "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200"}`}>
          {delta}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-600">{subtitle}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-slate-400 group-hover:text-slate-500 transition-colors">Performance</p>
    </div>
  );
}
