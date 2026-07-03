// ==========================================
// Worker Profile Page
// Detailed professional profile page.
// Backend later: GET /api/workers/:id
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { Star, MapPin, ShieldCheck, Clock, Languages } from "lucide-react";
import { motion } from "framer-motion";

function WorkerProfile() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Left Profile Card */}
          <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-2 bg-white rounded-[38px] p-8 shadow-sm"
          >
            <div className="flex flex-col md:flex-row gap-6 md:items-center">
              <div className="w-28 h-28 rounded-[34px] bg-gradient-to-br from-cyan-600 to-violet-700 text-white flex items-center justify-center text-5xl font-black">
                R
              </div>

              <div>
                <div className="flex items-center gap-2 text-emerald-700 font-black text-sm">
                  <ShieldCheck size={18} />
                  Verified Professional
                </div>

                <h1 className="text-4xl md:text-6xl font-black mt-2">
                  Ravi Sharma
                </h1>

                <p className="text-cyan-700 font-bold mt-2">
                  Electrician Specialist
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mt-10">
              <div className="bg-slate-50 rounded-2xl p-4">
                <Star className="text-amber-400" />
                <p className="font-black mt-2">4.8</p>
                <p className="text-sm text-slate-500">Rating</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                <Clock className="text-cyan-700" />
                <p className="font-black mt-2">18 min</p>
                <p className="text-sm text-slate-500">ETA</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                <MapPin className="text-violet-700" />
                <p className="font-black mt-2">2.1 km</p>
                <p className="text-sm text-slate-500">Distance</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                <Languages className="text-emerald-600" />
                <p className="font-black mt-2">Hindi, English</p>
                <p className="text-sm text-slate-500">Languages</p>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-black">About professional</h2>
              <p className="text-slate-600 mt-4 leading-8">
                Ravi Sharma is a verified electrician with experience in fan repair,
                wiring, switchboard issues, MCB problems and general home electrical work.
              </p>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-black">Skills</h2>

              <div className="flex flex-wrap gap-3 mt-4">
                {["Fan Repair", "Wiring", "Switchboard", "MCB", "Power Failure"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="bg-cyan-50 text-cyan-700 px-4 py-2 rounded-full font-bold text-sm"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Booking Sidebar */}
          <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-950 text-white rounded-[38px] p-8 h-fit sticky top-28"
          >
            <p className="text-slate-400">Starting price</p>
            <h2 className="text-4xl font-black mt-2">₹299</h2>

            <div className="mt-8 space-y-4 text-slate-300">
              <div className="flex justify-between">
                <span>Completed jobs</span>
                <b className="text-white">210</b>
              </div>

              <div className="flex justify-between">
                <span>Experience</span>
                <b className="text-white">8 years</b>
              </div>

              <div className="flex justify-between">
                <span>Availability</span>
                <b className="text-emerald-400">Available</b>
              </div>
            </div>

            <Link
              to="/booking"
              className="block text-center mt-8 w-full bg-amber-400 text-slate-950 py-4 rounded-2xl font-black hover:scale-[1.02] active:scale-95 transition"
            >
              Book Now
            </Link>

            <p className="text-slate-400 text-sm mt-5">
              Final price may vary after inspection.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default WorkerProfile;