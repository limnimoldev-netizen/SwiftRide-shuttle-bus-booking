
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Ticket,
  Route,
  Users,
  Settings,
  X,
  LogOut,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AdminSidebar({
  isOpen,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useLanguage();
  const km = language === "km";

  const menuItems = [
    {
      name: km ? "ផ្ទាំងគ្រប់គ្រង" : "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: km ? "ការកក់សំបុត្រ" : "Bookings",
      href: "/admin/bookings",
      icon: Ticket,
    },
    {
      name: km ? "ផ្លូវធ្វើដំណើរ" : "Routes",
      href: "/admin/routes",
      icon: Route,
    },
    {
      name: km ? "អ្នកដំណើរ" : "Passengers",
      href: "/admin/passengers",
      icon: Users,
    },
    {
      name: km ? "ការកំណត់" : "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    // Demo logout: redirect to the admin login page.
    onClose();
    router.push("/admin/login");
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0d2240] text-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* LOGO */}
      <div className="flex h-22 items-center justify-between border-b border-white/10 px-5">
        <Link
          href="/admin"
          onClick={onClose}
          className="flex items-center gap-3"
        >
          <div className="relative h-18 w-18 shrink-0">
            <Image
              src="/swiftride.webp"
              alt="SwiftRide Logo"
              fill
              priority
              sizes="68px"
              className="object-contain"
            />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-wide">
              SwiftRide
            </h1>
            <p className="text-xs text-blue-200">
              {km ? "ផ្ទាំងអ្នកគ្រប់គ្រង" : "Admin Panel"}
            </p>
          </div>
        </Link>

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-2 text-blue-100 transition hover:bg-white/10 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-blue-300">
          {km ? "ម៉ឺនុយមេ" : "Main Menu"}
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-950/20"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* SIDEBAR FOOTER */}
      <div className="space-y-3 border-t border-white/10 p-4">
        {/* ADMIN PROFILE */}
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400/20 font-bold text-blue-100">
            A
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {km ? "អ្នកគ្រប់គ្រង" : "Administrator"}
            </p>
            <p className="text-xs text-blue-200">
              {km ? "គ្រប់គ្រង SwiftRide" : "Manage SwiftRide"}
            </p>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500 hover:text-white"
        >
          <LogOut size={19} />
          {km ? "ចាកចេញ" : "Logout"}
        </button>
      </div>
    </aside>
  );
}
