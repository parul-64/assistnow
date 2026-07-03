// ==========================================
// Booking Page
// Step-based booking UI.
// Backend later: POST /api/bookings
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

function Booking() {
  const [success, setSuccess] = useState(false);

  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-16">
        <p className="text-cyan-700 font-black text-sm">BOOKING</p>

        <h1 className="text-4xl md:text-6xl font-black mt-3">
          Complete your booking
        </h1>

        <div className="grid lg:grid-cols-3 gap-6 mt-10">
          <div className="lg:col-span-2 bg-white rounded-[34px] p-6 md:p-8 shadow-sm">
            {success ? (
              <div className="text-center py-10">
                <CheckCircle size={64} className="text-emerald-600 mx-auto" />
                <h2 className="text-3xl font-black mt-5">Booking Confirmed</h2>
                <p className="text-slate-500 mt-3">
                  Worker will contact you soon.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black">Service Details</h2>

                <div className="grid md:grid-cols-2 gap-5 mt-6">
                  <input className="border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Full name" />
                  <input className="border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Phone number" />
                  <input className="border-2 border-slate-200 rounded-2xl p-4 outline-none md:col-span-2" placeholder="Full address" />
                  <input type="datetime-local" className="border-2 border-slate-200 rounded-2xl p-4 outline-none" />
                  <select className="border-2 border-slate-200 rounded-2xl p-4 outline-none">
                    <option>Cash Payment</option>
                    <option>Online Payment</option>
                  </select>
                </div>

                <button
                  onClick={() => setSuccess(true)}
                  className="mt-8 w-full bg-slate-950 text-white py-4 rounded-2xl font-black hover:bg-cyan-700 hover:scale-[1.01] active:scale-95 transition"
                >
                  Confirm Booking
                </button>
              </>
            )}
          </div>

          <div className="bg-slate-950 text-white rounded-[34px] p-6 shadow-sm">
            <h3 className="text-2xl font-black">Booking Summary</h3>

            <div className="mt-6 space-y-4 text-slate-300">
              <div className="flex justify-between">
                <span>Service</span>
                <b className="text-white">Electrician</b>
              </div>
              <div className="flex justify-between">
                <span>Professional</span>
                <b className="text-white">Ravi Sharma</b>
              </div>
              <div className="flex justify-between">
                <span>Starting Price</span>
                <b className="text-white">₹299</b>
              </div>
              <div className="flex justify-between">
                <span>ETA</span>
                <b className="text-white">18 min</b>
              </div>
            </div>

            <div className="mt-8 bg-white/10 rounded-2xl p-4 text-sm text-slate-300">
              Final price may vary after inspection.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Booking;