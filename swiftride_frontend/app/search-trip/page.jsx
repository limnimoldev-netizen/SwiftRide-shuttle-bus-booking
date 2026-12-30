import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { ArrowRight, Sunset, Sunrise, BedDouble, History, TicketX, ChevronDown } from "lucide-react";
import SearchBar from "../../components/layout/SearchBar";

const quickFilters = [
  { label: "18:00-24:00 (6)", icon: Sunset },
  { label: "06:00-12:00 (27)", icon: Sunrise },
  { label: "Sleeper (5)", icon: BedDouble },
  { label: "Reschedulable (43)", icon: History },
  { label: "Cancellable (26)", icon: TicketX },
];

const groups = [
  { title: "Departure time from source", options: ["06:00-12:00", "12:00-18:00", "18:00-24:00"] },
  { title: "Arrival time at destination", options: ["06:00-12:00", "12:00-18:00", "18:00-24:00"] },
  { title: "Bus features", options: ["WiFi", "Air conditioning", "Charging port"] },
];

export default function SearchTrip() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center gap-5 px-6">
          <Link
            href="/trips"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
          >
            <FaArrowLeft size={20} />
          </Link>

          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold">Phnom Penh</h2>
            <ArrowRight size={20} className="text-orange-500" />
            <h2 className="text-xl font-bold">Kampot</h2>
            <span className="ml-2 rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600">
              3 buses
            </span>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-6 py-8">
          <SearchBar cities={["Phnom Penh", "Kampot", "Siem Reap"]} km={false} />
        </section>
      </div>

      <div className="mx-auto grid max-w-7xl items-start gap-5 px-6 py-6 lg:grid-cols-[300px_1fr]">
        <aside className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <h3 className="border-b border-gray-200 p-5 text-xl font-bold">Filter buses</h3>

          <div className="flex flex-col items-start gap-3 p-5">
            {quickFilters.map(({ label, icon: Icon }) => (
              <label
                key={label}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:text-orange-600"
              >
                <input type="checkbox" className="sr-only" />
                <Icon size={18} />
                {label}
              </label>
            ))}
          </div>

          {groups.map((group) => (
            <details key={group.title} className="group border-t border-gray-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold">
                {group.title}
                <ChevronDown size={20} className="shrink-0 transition group-open:rotate-180" />
              </summary>

              <div className="space-y-3 px-5 pb-5 text-sm">
                {group.options.map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 accent-orange-500" />
                    {option}
                  </label>
                ))}
              </div>
            </details>
          ))}
        </aside>

        <section>{/* Your bus list goes here */}</section>
      </div>
    </main>
  );
}