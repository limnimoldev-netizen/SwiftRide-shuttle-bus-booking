
"use client";

import {
  Ticket,
  Route,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function AdminDashboard() {
  const { language } = useLanguage();
  const km = language === "km";

  const stats = [
    {
      title: km ? "ការកក់សំបុត្រសរុប" : "Total Bookings",
      value: "—",
      description: km ? "ព័ត៌មានការកក់សំបុត្រ" : "Booking information",
      icon: Ticket,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: km ? "ផ្លូវធ្វើដំណើរសរុប" : "Total Routes",
      value: "—",
      description: km ? "ផ្លូវឡានក្រុងដែលមាន" : "Available bus routes",
      icon: Route,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: km ? "អ្នកដំណើរសរុប" : "Total Passengers",
      value: "—",
      description: km ? "អ្នកដំណើរដែលបានចុះឈ្មោះ" : "Registered passengers",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* WELCOME */}
      <section>
        <p className="text-sm font-semibold text-orange-500">
          {km ? "ប្រព័ន្ធគ្រប់គ្រង" : "ADMINISTRATION"}
        </p>

        <h1 className="mt-2 text-2xl font-extrabold text-[#0d2240] sm:text-3xl">
          {km ? "សូមស្វាគមន៍មកកាន់ SwiftRide!" : "Welcome to SwiftRide!"}
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
          {km
            ? "គ្រប់គ្រងការកក់សំបុត្រ ផ្លូវធ្វើដំណើរ និងអ្នកដំណើររបស់អ្នកនៅកន្លែងតែមួយ។"
            : "Manage your bus bookings, routes and passengers from one place."}
        </p>
      </section>

      {/* STAT CARDS */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-[#0d2240]">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* ADMIN WORKSPACE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-[#0d2240]">
              {km ? "កន្លែងធ្វើការរបស់អ្នកគ្រប់គ្រង" : "Admin workspace"}
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {km
                ? "ផ្ទាំងគ្រប់គ្រងរបស់អ្នករួចរាល់ហើយ។ អ្នកអាចគ្រប់គ្រងការកក់សំបុត្រ ផ្លូវធ្វើដំណើរ និងអ្នកដំណើរនៅទីនេះ។"
                : "Your dashboard is ready. Manage bookings, routes and passengers from this workspace."}
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <ArrowUpRight size={24} />
          </div>
        </div>
      </section>
    </div>
  );
}
