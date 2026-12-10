import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
 
export default function Home() {
  return (

    <>
      <Navbar />
        <div className="bg-gray-100 min-h-screen flex flex-col items-center text-black justify-center">
          <h1>Welcome to the Home Page</h1>
        </div>

      <Footer />
    </>
  );
}
