import React from "react";
import { badgeClass } from "../data/mockData";

export default function EmployeeTable({ employees }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg shadow-slate-200/50">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Employees</h2>
            <p className="mt-1 text-sm font-medium text-slate-600">Latest workforce snapshot</p>
          </div>
        </div>
        <button className="group rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:shadow-xl hover:shadow-indigo-600/40 hover:-translate-y-0.5 active:translate-y-0">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            View all
          </span>
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white max-h-96 overflow-hidden overflow-y-auto shadow-sm">
        <table className="min-w-full">
          <thead className="sticky top-0 bg-gradient-to-r from-slate-100 to-slate-50 border-b-2 border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700">Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700">Department</th>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700">Designation</th>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700">Manager</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {employees.map((person, idx) => (
              <tr key={person.id} className={`transition-colors hover:bg-slate-50 ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/30"}`}>
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-900">{person.name}</div>
                  <div className="text-xs font-medium text-slate-500 mt-1">{person.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-slate-700">{person.department}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-slate-700">{person.designation}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-bold ${
                    person.status === "Active"
                      ? "bg-emerald-100 text-emerald-700"
                      : person.status === "On Leave"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-rose-100 text-rose-700"
                  }`}>
                    {person.status === "Active" && <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>}
                    {person.status === "On Leave" && <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2"></span>}
                    {person.status === "Resigned" && <span className="inline-block w-2 h-2 rounded-full bg-rose-500 mr-2"></span>}
                    {person.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-600">{person.manager}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
