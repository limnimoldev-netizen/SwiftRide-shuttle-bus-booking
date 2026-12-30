import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function SearchTrip() {
  return (
    <>

      <main className="min-h-screen bg-gray-50 bg-white">
        <div className="h-20 flex items-center px-10 gap-6 bg-white ">
          <Link href="/trips" className="text-2xl">
            <FaArrowLeft />
          </Link>

          <div>
            <h2 className="text-xl font-bold">
              Phnom Penh <span className="text-gray-400">→</span> Kampot
            </h2>

            <p className="text-gray-500">3 buses</p>
          </div>

        </div>

        <div>
            <h3 className="h-20 text-2xl flex items-center px-10 gap-6">Search Form</h3>
        </div>

        <div className="h-20 flex items-center px-10 gap-6 ">   
            <div>
                <h2 className="text-xl font-bold">Fitlers</h2>
                
            </div>
            
        </div>
      </main>

    </>
  );
}