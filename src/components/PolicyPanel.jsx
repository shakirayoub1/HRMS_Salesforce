import React from "react";

export default function PolicyPanel({ policies }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg shadow-slate-200/50">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 13l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Company Policies</h2>
            <p className="mt-1 text-sm font-medium text-slate-600">Latest policy updates and compliance status</p>
          </div>
        </div>
        <button
          onClick={() => {
            const base = window.SF_BASE_URL || "https://protivitiindiamember.lightning.force.com";
            const url = `${base}/lightning/o/Company_Policy__c/new?count=3&nooverride=1&useRecordTypeCheck=1&navigationLocation=LIST_VIEW&backgroundContext=%2Flightning%2Fo%2FCompany_Policy__c%2Flist%3FfilterName%3D__Recent`;
            window.open(url, "_blank", "noopener");
          }}
          className="group rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-600/30 transition-all hover:shadow-xl hover:shadow-purple-600/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Policy
          </span>
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-h-96 overflow-y-auto">
        {policies.map((policy) => (
          <div key={policy.category} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{policy.category}</p>
                <p className="mt-2 text-sm font-bold text-slate-900">Effective: {policy.effectiveDate}</p>
              </div>
              <span className={`inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all ${policy.active ? "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"}`}>
                {policy.active ? (
                  <>
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
                    Active
                  </>
                ) : (
                  <>
                    <span className="inline-block w-2 h-2 rounded-full bg-slate-400 mr-1.5"></span>
                    Draft
                  </>
                )}
              </span>
            </div>
            <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full transition-all ${policy.active ? "bg-gradient-to-r from-emerald-500 to-teal-500 w-full" : "bg-slate-300 w-1/3"}`}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
