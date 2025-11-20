"use client";

import { PawPrint, ClipboardList, Users, ShoppingBag } from "lucide-react";

const stats = [
  {
    label: "Total Pets Listed",
    value: 24,
    sublabel: "Active on platform",
    icon: PawPrint,
  },
  {
    label: "Pending Adoptions",
    value: 7,
    sublabel: "Awaiting review",
    icon: ClipboardList,
  },
  {
    label: "Registered Caregivers",
    value: 12,
    sublabel: "Verified profiles",
    icon: Users,
  },
  {
    label: "Shop Orders",
    value: 18,
    sublabel: "Last 30 days",
    icon: ShoppingBag,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Overview of Furlink activity – pets, adoptions, caregivers, and shop
          orders. You can later connect these cards to real API data.
        </p>
      </div>

      {/* Stats cards */}
      <section className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, sublabel, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border bg-white/80 backdrop-blur px-4 py-4 shadow-sm flex items-center gap-4"
          >
            <div className="rounded-xl bg-slate-900/90 text-white p-3">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {label}
              </p>
              <p className="text-2xl font-semibold text-slate-900">{value}</p>
              <p className="text-xs text-slate-500 mt-1">{sublabel}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Recent activity + quick actions (placeholder) */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border bg-white/80 backdrop-blur p-4 md:p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">
            Recent activity
          </h2>
          <p className="text-sm text-slate-600">
            Here you can later show the latest adoption applications, new pet
            listings, or caregiver registrations pulled from your backend
            (Django API).
          </p>
        </div>

        <div className="rounded-2xl border bg-white/80 backdrop-blur p-4 md:p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">
            Quick actions
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>• Add a new pet listing</li>
            <li>• Approve or reject adoption requests</li>
            <li>• Verify a new caregiver profile</li>
            <li>• Review shop orders or refunds</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
