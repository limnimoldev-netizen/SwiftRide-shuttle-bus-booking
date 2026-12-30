
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import BookingPanel from "@/components/home/BookingPanel";

const cities = [
  "Phnom Penh",
  "Siem Reap",
  "Sihanoukville",
  "Battambang",
  "Kampot",
];

const routes = [
  { to: "Siem Reap", duration: "5–6 hours", price: "$12" },
  { to: "Sihanoukville", duration: "4–5 hours", price: "$10" },
  { to: "Battambang", duration: "5–6 hours", price: "$11" },
];

const places = [
  {
    name: "Siem Reap",
    en: "Temples of Angkor",
    km: "ប្រាសាទអង្គរ",
    image: "/angkor.jpeg",
  },
  {
    name: "Sihanoukville",
    en: "Beautiful beaches and islands",
    km: "ឆ្នេរសមុទ្រ និងកោះដ៏ស្រស់ស្អាត",
    image:
      "https://asianovotours.com/frontend/media/2025/10/Koh-Rong-Saloem-Detaille-800x533.jpg.webp",
  },
  {
    name: "Kampot",
    en: "Peaceful riverside and mountain views",
    km: "ទេសភាពមាត់ទន្លេ និងភ្នំ",
    image:
      "https://cdn.audleytravel.com/752/536/55/16020701-bokor-national-park-kampot.jpg",
  },
];


const tripUrl = (to: string) => ({
  pathname: "/trips",
  query: { from: "Phnom Penh", to },
});

export default function Home() {
  const { language } = useLanguage();
  const km = language === "km";

  const t = (en: string, kh: string) => (km ? kh : en);

  const steps = [
    [
      t("Search your trip", "ស្វែងរកការធ្វើដំណើរ"),
      t(
        "Pick your cities and travel date.",
        "ជ្រើសរើសទីក្រុង និងថ្ងៃធ្វើដំណើរ។"
      ),
    ],
    [
      t("Choose your seat", "ជ្រើសរើសកៅអី"),
      t(
        "Window or aisle, front or back.",
        "ជ្រើសរើសកៅអីដែលអ្នកចង់បាន។"
      ),
    ],
    [
      t("Confirm and go", "បញ្ជាក់ការកក់"),
      t(
        "Check your details, then confirm.",
        "ពិនិត្យព័ត៌មាន រួចបញ្ជាក់ការកក់។"
      ),
    ],
  ];

  return (
    <main className="min-h-screen bg-[#f3f5f8] text-[#0d2240]">
    
      {/* HERO SECTION - SHORT REDBUS STYLE */}
      <section className="relative bg-[#f3f5f8]">
        {/* Short banner image */}
        <div className="relative h-[280px] overflow-hidden bg-[#0d2240] sm:h-[320px] lg:h-[350px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/logobus.png')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071a32]/90 via-[#071a32]/65 to-[#071a32]/25" />

          {/* Banner text */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
                SwiftRide
              </p>

              <h1
                className={`mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl ${
                  km ? "leading-relaxed" : "leading-tight tracking-tight"
                }`}
              >
                {t(
                  "Travel across Cambodia",
                  "ធ្វើដំណើរទូទាំងប្រទេសកម្ពុជា"
                )}
              </h1>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                {t(
                  "Find your bus. Choose your seat. Enjoy your journey.",
                  "ស្វែងរកឡានក្រុង ជ្រើសរើសកៅអី និងរីករាយជាមួយការធ្វើដំណើរ។"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Booking panel overlaps the banner */}
        <div className="relative z-20 mx-auto -mt-10 w-full max-w-7xl px-4 pb-8 sm:-mt-12 sm:px-8">
          <BookingPanel cities={cities} km={km} />
        </div>
      </section>


      {/* POPULAR ROUTES */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-orange-500">
              {t("Find your route", "ស្វែងរកផ្លូវធ្វើដំណើរ")}
            </p>

            <h2 className="text-2xl font-extrabold sm:text-3xl">
              {t(
                "Popular routes from Phnom Penh",
                "ផ្លូវពេញនិយមពីភ្នំពេញ"
              )}
            </h2>
          </div>

          <Link
            href="/trips"
            className="font-semibold text-blue-700 hover:underline"
          >
            {t("All trips", "ការធ្វើដំណើរទាំងអស់")}
          </Link>
        </div>

        <ul className="mt-6 space-y-3">
          {routes.map((r) => (
            <li key={r.to}>
              <Link
                href={tripUrl(r.to)}
                className="group flex overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-[#0d2240] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-2 p-5 sm:flex-row sm:items-center sm:gap-5">
                  <span className="font-bold sm:w-32">
                    Phnom Penh
                  </span>

                  <span className="flex flex-1 items-center gap-3 text-sm text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full border-2 border-[#0d2240]" />
                    <span className="h-px flex-1 bg-slate-300" />
                    {r.duration}
                    <span className="h-px flex-1 bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  </span>

                  <span className="font-bold sm:w-32 sm:text-right">
                    {r.to}
                  </span>
                </div>

                {/* Ticket price */}
                <div className="relative flex w-28 shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-slate-300 bg-amber-50 p-3 sm:w-36">
                  <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-[#f3f5f8]" />
                  <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-[#f3f5f8]" />

                  <span className="text-xs text-slate-500">
                    {t("from", "ចាប់ពី")}
                  </span>

                  <span className="text-2xl font-extrabold tabular-nums">
                    {r.price}
                  </span>

                  <span className="text-sm font-bold text-orange-600 group-hover:underline">
                    {t("Book", "កក់")}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-7">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-orange-500">
            {t("Explore Cambodia", "ស្វែងយល់ពីកម្ពុជា")}
          </p>

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            {t("Where would you like to go?", "តើអ្នកចង់ទៅទីណា?")}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-[3fr_2fr] md:grid-rows-2">
          {places.map((p, i) => (
            <Link
              key={p.name}
              href={tripUrl(p.name)}
              className={`group relative min-h-[200px] overflow-hidden rounded-lg bg-slate-700 ${
                i === 0 ? "min-h-[300px] md:row-span-2" : ""
              }`}
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071a32]/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

              <span className="absolute bottom-3 left-3 right-3 rounded-md bg-white px-4 py-3 shadow-lg sm:right-auto">
                <span className="block text-lg font-extrabold text-[#0d2240]">
                  {p.name}
                </span>

                <span className="block text-sm text-slate-600">
                  {km ? p.km : p.en}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW BOOKING WORKS */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-orange-500">
            {t("Easy steps", "ជំហានងាយៗ")}
          </p>

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            {t("How booking works", "របៀបកក់សំបុត្រ")}
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            {t(
              "Book your next journey with just three simple steps.",
              "កក់ការធ្វើដំណើរបន្ទាប់របស់អ្នកត្រឹមតែបីជំហានងាយៗ។"
            )}
          </p>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map(([title, description], i) => (
            <li
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-sm font-extrabold tracking-widest text-orange-500">
                STEP 0{i + 1}
              </span>

              <h3 className="mt-4 text-lg font-bold">
                {title}
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#0d2240] p-8 text-white sm:p-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-400">
              SwiftRide
            </p>

            <h2 className="text-2xl font-extrabold sm:text-3xl">
              {t(
                "Ready for your next journey?",
                "ត្រៀមខ្លួនសម្រាប់ការធ្វើដំណើរបន្ទាប់ហើយឬនៅ?"
              )}
            </h2>

            <p className="mt-3 leading-7 text-blue-100">
              {t(
                "Find your route and book your bus ticket today.",
                "ស្វែងរកផ្លូវ និងកក់សំបុត្រឡានក្រុងរបស់អ្នកថ្ងៃនេះ។"
              )}
            </p>
          </div>

          <Link
            href="/trips"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            {t("Find a trip", "ស្វែងរកការធ្វើដំណើរ")}
            <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
