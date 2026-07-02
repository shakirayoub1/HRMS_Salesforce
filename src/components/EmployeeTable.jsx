import React from "react";
import { badgeClass } from "../data/mockData";

export default function EmployeeTable({ employees }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Employees</h2>
            <p className="mt-1 text-sm text-slate-500">Latest workforce snapshot</p>
          </div>
        </div>
        <button className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700">
          View all
        </button>
      </div>
      <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 max-h-96 overflow-y-auto">
        <table className="min-w-full text-sm text-slate-700">
          <thead className="bg-slate-100 text-slate-500">
            <tr>
              <th className="px-5 py-4 text-left">Name</th>
              <th className="px-5 py-4 text-left">Department</th>
              <th className="px-5 py-4 text-left">Designation</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-left">Manager</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((person) => (
              <tr key={person.id} className="border-t border-slate-200 hover:bg-slate-100">
                <td className="px-5 py-4">
                  <div className="font-medium text-slate-900">{person.name}</div>
                  <div className="text-xs text-slate-500">{person.email}</div>
                </td>
                <td className="px-5 py-4 text-slate-700">{person.department}</td>
                <td className="px-5 py-4 text-slate-700">{person.designation}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(person.status)}`}>
                    {person.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-700">{person.manager}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
