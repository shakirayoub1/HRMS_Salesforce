import React from "react";

export default function DonutChart({ title, subtitle, segments }) {
  const total = segments.reduce((sum, item) => sum + item.value, 0);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/20">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 6v6l3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{title}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{total}%</p>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          </div>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">Breakdown</div>
      </div>

      <div className="mt-6 flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-40 w-40">
          {segments.map((segment) => {
            const dash = (segment.value / total) * circumference;
            const circle = (
              <circle
                key={segment.label}
                r={radius}
                cx="60"
                cy="60"
                fill="transparent"
                stroke={segment.color}
                strokeWidth="16"
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            );
            offset += dash;
            return circle;
          })}
          <circle cx="60" cy="60" r={radius - 12} fill="#ffffff" />
          <text x="60" y="62" textAnchor="middle" className="text-sm font-semibold fill-slate-900">
            {Math.round((segments[0].value / total) * 100)}%
          </text>
        </svg>
      </div>

      <div className="mt-6 grid gap-3">
        {segments.map((segment) => (
          <div key={segment.label} className="flex items-center justify-between gap-4 rounded-3xl bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }} />
              <span className="text-sm text-slate-700">{segment.label}</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">{segment.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
