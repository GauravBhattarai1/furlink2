"use client";

import { PawPrint, Plus, Edit3, Trash2 } from "lucide-react";

const mockPets = [
  {
    id: 1,
    name: "Milo",
    type: "Cat",
    status: "Available",
    location: "Kathmandu",
  },
  {
    id: 2,
    name: "Bruno",
    type: "Dog",
    status: "Adopted",
    location: "Pokhara",
  },
  {
    id: 3,
    name: "Luna",
    type: "Dog",
    status: "Pending",
    location: "Lalitpur",
  },
];

const statusColors = {
  Available: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Adopted: "bg-slate-100 text-slate-600",
};

export default function AdminPetsPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-slate-900 flex items-center gap-2">
            <PawPrint className="w-5 h-5" />
            Pets
          </h1>
          <p className="text-sm text-slate-600">
            View, edit, or remove pet listings shown to adopters.
          </p>
        </div>

        <button className="inline-flex items-center gap-2 rounded-xl border border-slate-900 bg-slate-900 text-white px-3 py-2 text-sm font-medium hover:bg-slate-800 transition">
          <Plus className="w-4 h-4" />
          Add pet
        </button>
      </header>

      <div className="overflow-x-auto rounded-2xl border bg-white/80 backdrop-blur">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockPets.map((pet) => (
              <tr
                key={pet.id}
                className="border-b last:border-b-0 hover:bg-slate-50/70"
              >
                <td className="px-4 py-3 text-slate-900 font-medium">
                  {pet.name}
                </td>
                <td className="px-4 py-3 text-slate-700">{pet.type}</td>
                <td className="px-4 py-3 text-slate-700">{pet.location}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      statusColors[pet.status] || "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {pet.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button className="inline-flex items-center rounded-lg border px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-100 gap-1">
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                    <button className="inline-flex items-center rounded-lg border px-2.5 py-1 text-xs text-red-600 border-red-200 hover:bg-red-50 gap-1">
                      <Trash2 className="w-3 h-3" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500">
        Later: connect this table to your real pet API endpoints (list, create,
        update, delete) from your Django backend.
      </p>
    </div>
  );
}
