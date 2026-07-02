import React from "react";

export default function StatCard({ title, value, delta, subtitle }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 16h4l2-4 4 4 4-8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20h16" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
          </div>
        </div>
        <span className={`rounded-2xl px-4 py-2 text-sm font-semibold ${delta.includes("-") ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
          {delta}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">{subtitle}</p>
      <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-400">Performance Overview</p>
    </div>
  );
}
