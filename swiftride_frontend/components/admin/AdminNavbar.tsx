
"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

type AdminNavbarProps = {
  onMenuClick: () => void;
};

export default function AdminNavbar({
  onMenuClick,
}: AdminNavbarProps) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  const pageTitles: Record<string, [string, string]> = {
    "/admin": ["Dashboard", "ផ្ទាំងគ្រប់គ្រង"],
    "/admin/bookings": ["Bookings", "ការកក់សំបុត្រ"],
    "/admin/routes": ["Routes", "ផ្លូវធ្វើដំណើរ"],
    "/admin/passengers": ["Passengers", "អ្នកដំណើរ"],
    "/admin/settings": ["Settings", "ការកំណត់"],
  };

  const [englishTitle, khmerTitle] =
    pageTitles[pathname] || ["Admin Dashboard", "ផ្ទាំងគ្រប់គ្រង"];

  const pageTitle = language === "km" ? khmerTitle : englishTitle;
  const km = language === "km";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm sm:px-8">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-[#0d2240] transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-extrabold text-[#0d2240] sm:text-xl">
            {pageTitle}
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            {km
              ? "ប្រព័ន្ធគ្រប់គ្រង SwiftRide"
              : "SwiftRide Administration"}
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* LANGUAGE SWITCHER */}
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={`rounded-md px-3 py-2 text-xs font-bold transition ${
              language === "en"
                ? "bg-[#0d2240] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            EN
          </button>

          <button
            type="button"
            onClick={() => setLanguage("km")}
            aria-pressed={language === "km"}
            className={`rounded-md px-3 py-2 text-xs font-bold transition ${
              language === "km"
                ? "bg-[#0d2240] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            ខ្មែរ
          </button>
        </div>

        {/* ADMIN PROFILE */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold text-[#0d2240]">
              {km ? "អ្នកគ្រប់គ្រង" : "Admin"}
            </p>

            <p className="text-xs text-slate-500">
              {km ? "អ្នកគ្រប់គ្រងប្រព័ន្ធ" : "Administrator"}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
