"use client";

import { ClipboardList, Check, X } from "lucide-react";

const mockAdoptions = [
  {
    id: 101,
    petName: "Milo",
    applicantName: "Sita Sharma",
    status: "Pending",
    submittedAt: "2025-11-10",
  },
  {
    id: 102,
    petName: "Bruno",
    applicantName: "Rahul Thapa",
    status: "Approved",
    submittedAt: "2025-11-05",
  },
  {
    id: 103,
    petName: "Luna",
    applicantName: "Anita Karki",
    status: "Rejected",
    submittedAt: "2025-11-02",
  },
];

const statusColors = {
  Pending: "bg-amber-100 text-amber-700",
  Approved: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-rose-100 text-rose-700",
};

export default function AdminAdoptionsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900 flex items-center gap-2">
          <ClipboardList className="w-5 h-5" />
          Adoption Requests
        </h1>
        <p className="text-sm text-slate-600">
          Review and decide on adoption applications submitted by adopters.
        </p>
      </header>

      <div className="overflow-x-auto rounded-2xl border bg-white/80 backdrop-blur">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Request ID</th>
              <th className="px-4 py-3">Pet</th>
              <th className="px-4 py-3">Applicant</th>
              <th className="px-4 py-3">Submitted</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockAdoptions.map((req) => (
              <tr
                key={req.id}
                className="border-b last:border-b-0 hover:bg-slate-50/70"
              >
                <td className="px-4 py-3 text-slate-900 font-medium">
                  #{req.id}
                </td>
                <td className="px-4 py-3 text-slate-700">{req.petName}</td>
                <td className="px-4 py-3 text-slate-700">
                  {req.applicantName}
                </td>
                <td className="px-4 py-3 text-slate-700">{req.submittedAt}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      statusColors[req.status] || "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50">
                      <Check className="w-3 h-3" />
                      Approve
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs text-rose-700 border-rose-200 hover:bg-rose-50">
                      <X className="w-3 h-3" />
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500">
        Later: replace this mock data with real adoption applications from your
        backend, and wire the Approve/Reject buttons to update status via API.
      </p>
    </div>
  );
}
