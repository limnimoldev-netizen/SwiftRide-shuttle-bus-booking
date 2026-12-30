"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeftRight,
  CalendarDays,
  MapPin,
  Search,
} from "lucide-react";

type SearchBarProps = {
  cities?: string[];
  km?: boolean;
};

export default function SearchBar({
  cities = [
    "Phnom Penh",
    "Siem Reap",
    "Kampot",
    "Sihanoukville",
    "Battambang",
  ],
  km = false,
}: SearchBarProps) {
  const [from, setFrom] = useState("Phnom Penh");
  const [to, setTo] = useState("Siem Reap");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");

  // Get today's date
  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  // Swap cities
  const swapCities = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="w-full">
      <form
        action="/trips"
        method="GET"
        className="mx-auto grid max-w-7xl gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.16)] md:grid-cols-[1fr_auto_1fr_1fr_auto] md:items-end md:gap-3 md:p-7"
      >
        {/* FROM */}
        <div className="min-w-0">
          <label
            htmlFor="from"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            {km ? "ចេញពី" : "From"}
          </label>

          <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 transition focus-within:border-blue-500">
            <MapPin size={19} className="shrink-0 text-blue-700" />

            <select
              id="from"
              name="from"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
              required
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* SWAP BUTTON */}
        <div className="flex justify-center md:pb-1">
          <button
            type="button"
            onClick={swapCities}
            aria-label="Swap departure and destination"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500"
          >
            <ArrowLeftRight size={18} />
          </button>
        </div>

        {/* TO */}
        <div className="min-w-0">
          <label
            htmlFor="to"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            {km ? "ទៅកាន់" : "To"}
          </label>

          <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 transition focus-within:border-blue-500">
            <MapPin size={19} className="shrink-0 text-orange-500" />

            <select
              id="to"
              name="to"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
              required
            >
              {cities.map((city) => (
                <option key={city} value={city} disabled={city === from}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* DATE */}
        <div className="min-w-0">
          <label
            htmlFor="date"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            {km ? "ថ្ងៃធ្វើដំណើរ" : "Travel Date"}
          </label>

          <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 transition focus-within:border-blue-500">
            <CalendarDays size={19} className="shrink-0 text-blue-700" />

            <input
              id="date"
              name="date"
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm font-semibold text-slate-800 outline-none"
              required
            />
          </div>
        </div>

        {/* SEARCH BUTTON */}
        <button
          type="submit"
          disabled={from === to}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Search size={18} />
          {km ? "ស្វែងរក" : "Search"}
        </button>
      </form>
    </div>
  );
}