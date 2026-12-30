"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.home, href: "/" },
    { name: t.findTrips, href: "/search-trip" },
    { name: t.myBookings, href: "/my-bookings" },
  ];

  const activeLink = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close mobile menu after changing page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const languageSwitcher = (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1">
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="Switch to English"
        aria-pressed={language === "en"}
        className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
          language === "en"
            ? "bg-[#142D4E] text-white shadow-sm"
            : "text-slate-500 hover:bg-white hover:text-[#142D4E]"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage("km")}
        aria-label="ប្តូរទៅភាសាខ្មែរ"
        aria-pressed={language === "km"}
        className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
          language === "km"
            ? "bg-[#142D4E] text-white shadow-sm"
            : "text-slate-500 hover:bg-white hover:text-[#142D4E]"
        }`}
      >
        ខ្មែរ
      </button>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-[0_2px_15px_rgba(15,35,65,0.04)] backdrop-blur-xl">

        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Brand */}
          <Link
            href="/"
            aria-label="SwiftRide Home"
            className="group flex shrink-0 items-center"
          >
            <Image
              src="/swiftride-logo.webp"
              alt="SwiftRide"
              width={300}
              height={150}
              priority
              className="h-20 w-50 object-contain object-left transition duration-300 group-hover:scale-[1.02] sm:w-48"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden h-full items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = activeLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-full items-center px-4 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? "text-[#142D4E]"
                      : "text-slate-500 hover:text-[#142D4E]"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full bg-orange-500 transition-all duration-300 ${
                      active
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">

            {languageSwitcher}

            <Link
              href="/profile"
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeLink("/profile")
                  ? "bg-blue-50 text-blue-800"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#142D4E]"
              }`}
            >
              {t.myProfile}
            </Link>

            <Link
              href="/trips"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/30"
            >
              {t.bookTrip}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#142D4E] transition-all hover:border-blue-200 hover:bg-blue-50 md:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

        </nav>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ease-in-out md:hidden ${
            menuOpen
              ? "max-h-[500px] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="mx-auto max-w-7xl space-y-2 px-5 py-5 sm:px-8">

            {navLinks.map((link) => {
              const active = activeLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    active
                      ? "bg-blue-50 text-[#142D4E]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}

                  {active && (
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                  )}
                </Link>
              );
            })}

            <Link
              href="/profile"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                activeLink("/profile")
                  ? "bg-blue-50 text-[#142D4E]"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t.myProfile}
            </Link>

            {/* Language */}
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm font-medium text-slate-600">
                Language
              </span>
              {languageSwitcher}
            </div>

            {/* Book Trip */}
            <Link
              href="/trips"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:shadow-lg"
            >
              {t.bookTrip}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>

          </div>
        </div>

      </header>

      {/* Mobile menu backdrop */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}
    </>
  );
}