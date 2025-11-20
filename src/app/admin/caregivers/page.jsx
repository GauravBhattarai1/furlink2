"use client";

import { Users } from "lucide-react";

export default function AdminCaregiversPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Caregivers
        </h1>
        <p className="text-sm text-slate-600">
          Manage caregivers who can post pets, provide services, or foster
          animals. This is a placeholder – you can extend it using your real
          caregiver model.
        </p>
      </header>

      <div className="rounded-2xl border bg-white/80 backdrop-blur p-4 md:p-5">
        <p className="text-sm text-slate-700">
          Coming soon: table of caregiver accounts, verification status, and
          ability to enable/disable profiles. Connect this page to your Django
          API once the caregiver endpoints are ready.
        </p>
      </div>
    </div>
  );
}
