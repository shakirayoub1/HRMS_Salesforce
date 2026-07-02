import React, { useState } from "react";

export default function EnhancedDonutChart({ title, subtitle, segments }) {
  const [hoveredSegment, setHoveredSegment] = useState(null);
  const total = segments.reduce((sum, item) => sum + item.value, 0);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50 transition-shadow hover:shadow-xl hover:shadow-slate-200/70">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">{total}%</p>
            <p className="mt-1 text-sm font-medium text-slate-600">{subtitle}</p>
          </div>
        </div>
        <div className="rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 px-4 py-2 text-xs font-bold uppercase tracking-wide text-violet-700 shadow-sm">
          Breakdown
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-8 lg:flex-row lg:items-start">
        <div className="relative flex-shrink-0">
          <svg viewBox="0 0 140 140" className="h-48 w-48">
            <defs>
              <filter id="chart-shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
              </filter>
            </defs>
            {segments.map((segment, idx) => {
              const isHovered = hoveredSegment === idx;
              const dash = (segment.value / total) * circumference;
              const circle = (
                <circle
                  key={segment.label}
                  r={radius}
                  cx="70"
                  cy="70"
                  fill="transparent"
                  stroke={segment.color}
                  strokeWidth={isHovered ? "18" : "16"}
                  strokeDasharray={`${dash} ${circumference}`}
                  strokeDashoffset={-offset}
                  strokeLinecap="round"
                  transform="rotate(-90 70 70)"
                  className="transition-all duration-300"
                  filter="url(#chart-shadow)"
                  opacity={hoveredSegment === null || isHovered ? 1 : 0.6}
                  onMouseEnter={() => setHoveredSegment(idx)}
                  onMouseLeave={() => setHoveredSegment(null)}
                  style={{ cursor: "pointer" }}
                />
              );
              offset += dash;
              return circle;
            })}
            <circle cx="70" cy="70" r={radius - 16} fill="#ffffff" filter="url(#chart-shadow)" />
            <text
              x="70"
              y="73"
              textAnchor="middle"
              className="fill-slate-900 font-bold"
              style={{ fontSize: "20px" }}
            >
              {hoveredSegment !== null
                ? `${Math.round((segments[hoveredSegment].value / total) * 100)}%`
                : `${Math.round((segments[0].value / total) * 100)}%`}
            </text>
          </svg>
        </div>

        <div className="w-full space-y-3 lg:space-y-4">
          {segments.map((segment, idx) => {
            const percentage = Math.round((segment.value / total) * 100);
            const isHovered = hoveredSegment === idx;
            return (
              <div
                key={segment.label}
                onMouseEnter={() => setHoveredSegment(idx)}
                onMouseLeave={() => setHoveredSegment(null)}
                className={`group rounded-2xl px-4 py-3 transition-all duration-300 ${
                  isHovered
                    ? "bg-slate-900 shadow-lg shadow-slate-900/20"
                    : "bg-slate-50 hover:bg-slate-100"
                }`}
                style={{ cursor: "pointer" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full transition-all ${isHovered ? "h-4 w-4" : ""}`}
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className={`text-sm font-semibold transition-colors ${isHovered ? "text-white" : "text-slate-700"}`}>
                      {segment.label}
                    </span>
                  </div>
                  <span className={`text-sm font-bold transition-colors ${isHovered ? "text-white" : "text-slate-900"}`}>
                    {percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
