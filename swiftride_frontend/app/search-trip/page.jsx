import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import SearchBar from "../../components/layout/SearchBar";

export default function SearchTrip() {
  return (
    <main className="min-h-screen bg-gray-50">

      <div className="bg-white "> 

        <div className="mx-auto flex h-20 max-w-7xl items-center gap-5 px-6">
          <Link
            href="/trips"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
          >
            <FaArrowLeft size={20} />
          </Link>

          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">
              Phnom Penh
            </h2>

            <ArrowRight size={20} className="text-orange-500" />

            <h2 className="text-xl font-bold text-gray-900">
              Kampot
            </h2>

            <span className="ml-2 rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600">
              3 buses
            </span>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-6 py-8">
          <SearchBar cities={["Phnom Penh", "Kampot", "Siem Reap"]} km={false} />
        </section>

      </div>

      <div className="mx-auto  py-8">
        <div className="mx-auto max-w-7xl px-6 py-8 bg-white rounded-lg shadow-md">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Filter</h2>
          
        </div>
      </div>  
      

    </main>
  );
}