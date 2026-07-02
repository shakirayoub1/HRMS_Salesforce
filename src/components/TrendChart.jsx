import React from "react";

function buildPath(data, width = 320, height = 110, padding = 16) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  return data
    .map((value, index) => {
      const x = padding + (index * (width - padding * 2)) / (data.length - 1);
      const y = height - padding - ((value - min) * (height - padding * 2)) / range;
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

export default function TrendChart({ title, subtitle, value, data, color = "text-brand-200", stroke = "#818cf8" }) {
  const path = buildPath(data);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 16l4-4 4 4 6-8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20h16" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{title}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          </div>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
          Trend
        </div>
      </div>
      <div className="mt-6">
        <svg viewBox="0 0 320 120" className="h-28 w-full overflow-visible">
          <defs>
            <linearGradient id="gradientStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <path d={path} fill="none" stroke="url(#gradientStroke)" strokeWidth="3" strokeLinecap="round" />
          {data.map((value, index) => {
            const max = Math.max(...data);
            const min = Math.min(...data);
            const range = max - min || 1;
            const x = 16 + (index * (320 - 32)) / (data.length - 1);
            const y = 120 - 16 - ((value - min) * (120 - 32)) / range;
            return <circle key={index} cx={x} cy={y} r="4" fill="#818cf8" stroke="#0f172a" strokeWidth="2" />;
          })}
        </svg>
      </div>
    </div>
  );
}
