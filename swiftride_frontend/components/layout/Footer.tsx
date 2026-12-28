
"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { label: t.home, href: "/" },
    { label: t.findTrips, href: "/trips" },
    { label: t.myBookings, href: "/my-bookings" },
    { label: t.myProfile, href: "/profile" },
  ];

  const socials = [
    {
      name: "Facebook",
      href: "https://facebook.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "Telegram",
      href: "https://telegram.org/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M21.8 4.3 18.6 20c-.2 1.1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.3L6 13.3l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 2.9c.9-.3 1.7.2 1.4 1.4Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white text-[#142D4E]">

      <div className="mx-auto max-w-7xl px-6 pb-7 pt-12 sm:px-8 lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex">
              <Image
                src="/swiftride-logo.webp"
                alt="SwiftRide"
                width={260}
                height={120}
                className="h-20 w-52 object-contain object-left"
              />
            </Link>

            <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
              {t.description}
            </p>

            {/* Social Media */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-[#142D4E]">
                Follow us
              </p>

              <div className="flex items-center gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors duration-200 hover:bg-[#2563EB] hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#142D4E]">
              {t.quickNavigation}
            </h3>

            <ul className="mt-5 space-y-3.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors duration-200 hover:text-[#2563EB]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-[#142D4E]">
              Contact & Support
            </h3>

            <div className="mt-5 space-y-4">

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Email
                </p>
                <a
                  href="mailto:support@swiftride.com"
                  className="mt-1.5 block text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
                >
                  support@swiftride.com
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Phone
                </p>
                <a
                  href="tel:+855962221351"
                  className="mt-1.5 block text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
                >
                  +855 96 222 1351
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Location
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Phnom Penh, Cambodia
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-11 border-t border-slate-200 pt-5">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">

            <p className="text-xs text-slate-400">
              © 2026 SwiftRide. {t.copyright}
            </p>

            <p className="text-xs font-medium text-[#2563EB]">
              {t.tagline}
              {t.tagline}
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
