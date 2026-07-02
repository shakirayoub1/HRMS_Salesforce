import React from "react";
import { badgeClass } from "../data/mockData";

export default function LeaveRequestsPanel({ requests }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg shadow-slate-200/50">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M8 7V3m8 4V3M5 11h14" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="4" y="7" width="16" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Leave Requests</h2>
          <p className="mt-1 text-sm font-medium text-slate-600">Recent requests requiring action</p>
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {requests.map((request) => (
          <div key={request.id} className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <p className="font-bold text-slate-900">{request.employee}</p>
                <p className="text-xs text-slate-600 mt-1">{request.type}</p>
              </div>
              <span className={`inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap ${
                request.status === "Approved"
                  ? "bg-emerald-100 text-emerald-700"
                  : request.status === "Pending"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-rose-100 text-rose-700"
              }`}>
                {request.status === "Approved" && <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>}
                {request.status === "Pending" && <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-1.5"></span>}
                {request.status === "Rejected" && <span className="inline-block w-2 h-2 rounded-full bg-rose-500 mr-1.5"></span>}
                {request.status}
              </span>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-slate-600">{request.period}</p>
              <button
                onClick={() => {
                  const base = window.SF_BASE_URL || "https://protivitiindiamember.lightning.force.com";
                  const url = `${base}/lightning/r/Leave_Request__c/${request.id}/view`;
                  window.open(url, "_blank", "noopener");
                }}
                className="rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Review Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
