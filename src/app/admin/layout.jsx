"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PawPrint,
  Users,
  ClipboardList,
  Settings,
} from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pets", label: "Pets", icon: PawPrint },
  { href: "/admin/adoptions", label: "Adoptions", icon: ClipboardList },
  { href: "/admin/caregivers", label: "Caregivers", icon: Users },
  // { href: "/admin/settings", label: "Settings", icon: Settings }, // for later
];

function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:flex-col w-64 border-r bg-white/80 backdrop-blur">
      <div className="h-16 border-b flex items-center px-6">
        <span className="text-lg font-semibold tracking-tight">
          Furlink Admin
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {adminLinks.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/admin" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition
                ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t text-xs text-slate-500">
        Logged in as <span className="font-semibold">Admin</span>
      </div>
    </aside>
  );
}

function AdminTopBar() {
  return (
    <header className="md:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b bg-white/80 backdrop-blur">
      <h1 className="text-base font-semibold">Furlink Admin</h1>
      {/* You can add a mobile menu toggle here later if you want */}
    </header>
  );
}

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* On mobile we show a simple top bar; on desktop we show full sidebar */}
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1">
          <AdminTopBar />
          <main className="p-4 md:p-6 lg:p-8 space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
