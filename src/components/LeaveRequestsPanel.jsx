import React from "react";
import { badgeClass } from "../data/mockData";

export default function LeaveRequestsPanel({ requests }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 7V3m8 4V3M5 11h14" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="4" y="7" width="16" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Leave Requests</h2>
          <p className="mt-1 text-sm text-slate-500">Recent requests requiring action</p>
        </div>
      </div>
      <div className="mt-6 space-y-4 max-h-96 overflow-y-auto">
        {requests.map((request) => (
          <div key={request.id} className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200 transition hover:bg-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-slate-900">{request.employee}</p>
                <p className="text-sm text-slate-500">{request.type}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(request.status)}`}>
                {request.status}
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">{request.period}</p>
              <button
                onClick={() => {
                  const base = window.SF_BASE_URL || "https://protivitiindiamember.lightning.force.com";
                  const url = `${base}/lightning/r/Leave_Request__c/${request.id}/view`;
                  window.open(url, "_blank", "noopener");
                }}
                className="rounded-2xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-indigo-700"
              >
                Review
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
