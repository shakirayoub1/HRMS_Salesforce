import React from "react";

export default function PolicyPanel({ policies }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 11.5 11 13l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Company Policies</h2>
            <p className="mt-1 text-sm text-slate-500">Latest policy updates and status</p>
          </div>
        </div>
        <button
          onClick={() => {
            const base = window.SF_BASE_URL || "https://protivitiindiamember.lightning.force.com";
            const url = `${base}/lightning/o/Company_Policy__c/new?count=3&nooverride=1&useRecordTypeCheck=1&navigationLocation=LIST_VIEW&backgroundContext=%2Flightning%2Fo%2FCompany_Policy__c%2Flist%3FfilterName%3D__Recent`;
            window.open(url, "_blank", "noopener");
          }}
          className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700"
        >
          Add Policy
        </button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 max-h-96 overflow-y-auto">
        {policies.map((policy) => (
          <div key={policy.category} className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">{policy.category}</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Effective {policy.effectiveDate}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${policy.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                {policy.active ? "Active" : "Draft"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
