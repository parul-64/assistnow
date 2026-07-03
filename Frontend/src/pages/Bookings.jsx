// ==========================================
// Bookings Page
// Shows user's booking history.
// Backend integration later: GET /api/bookings
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CalendarCheck } from "lucide-react";

function Bookings() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-20">
        <p className="text-cyan-700 font-black text-sm">MY BOOKINGS</p>

        <h1 className="text-4xl md:text-6xl font-black mt-3">
          Your service bookings
        </h1>

        <div className="bg-white rounded-[34px] p-8 md:p-12 shadow-sm mt-10 text-center">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-cyan-50 flex items-center justify-center">
            <CalendarCheck size={38} className="text-cyan-700" />
          </div>

          <h2 className="text-3xl font-black mt-6">
            No bookings yet
          </h2>

          <p className="text-slate-500 mt-3 max-w-md mx-auto">
            Once you book a professional, your booking details and status will appear here.
          </p>

          <a
            href="/services"
            className="inline-block mt-8 bg-slate-950 text-white px-7 py-4 rounded-2xl font-black hover:bg-cyan-700 transition"
          >
            Explore Services
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Bookings;