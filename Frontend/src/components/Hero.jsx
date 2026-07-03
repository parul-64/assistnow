// ==========================================
// Hero Section
// First visual section of the homepage.
// Goal: communicate trust, speed, and premium local help.
// Uses Framer Motion for smooth startup-style animations.
// ==========================================

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, Star, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 pt-14 md:pt-20 pb-16 grid lg:grid-cols-2 gap-12 lg:gap-14 items-center relative">
      
      {/* Soft background glow for premium visual depth */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-10 right-10 w-[300px] md:w-[420px] h-[300px] md:h-[420px] bg-cyan-300/30 blur-[120px] rounded-full"
      />

      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-[260px] md:w-[360px] h-[260px] md:h-[360px] bg-violet-300/30 blur-[120px] rounded-full"
      />

      {/* Left content */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-xs md:text-sm font-bold text-cyan-700 mb-7">
          <ShieldCheck size={17} /> Verified workers. Faster local help.
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.05]">
          Trusted help for <br />
          <span className="bg-gradient-to-r from-cyan-700 via-slate-900 to-violet-700 bg-clip-text text-transparent">
            every home emergency.
          </span>
        </h1>

        <p className="text-slate-600 text-base md:text-lg mt-7 max-w-xl leading-8">
          Book electricians, plumbers, carpenters and domestic helpers with verified profiles,
          transparent ratings and quick availability.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <button className="w-full sm:w-auto justify-center bg-cyan-700 text-white px-7 py-4 rounded-2xl font-black flex items-center gap-2 shadow-[0_20px_40px_rgba(14,116,144,0.25)] hover:scale-[1.03] active:scale-95 transition">
            Book Now <ArrowRight size={18} />
          </button>

          <button className="w-full sm:w-auto bg-white px-7 py-4 rounded-2xl font-black shadow-md hover:scale-[1.03] active:scale-95 transition">
            Explore Services
          </button>
        </div>

        {/* Trust numbers */}
        <div className="mt-12 grid grid-cols-3 gap-4 md:gap-5 max-w-lg">
          <div>
            <h3 className="text-2xl md:text-3xl font-black">4+</h3>
            <p className="text-xs md:text-sm text-slate-500">Core services</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-black">24/7</h3>
            <p className="text-xs md:text-sm text-slate-500">Future emergency</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-black">100%</h3>
            <p className="text-xs md:text-sm text-slate-500">Verification focus</p>
          </div>
        </div>
      </motion.div>

      {/* Right premium service preview card */}
      <motion.div
        initial={{ opacity: 0, x: 45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="bg-white rounded-[32px] md:rounded-[42px] p-4 md:p-7 shadow-[0_35px_120px_rgba(15,23,42,0.16)] border border-white"
        >
          <div className="bg-slate-950 rounded-[28px] md:rounded-[34px] p-5 md:p-8 text-white relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-52 h-52 bg-cyan-500/30 blur-3xl rounded-full"></div>

            <div className="flex items-center justify-between relative z-10">
              <p className="text-slate-300 text-sm">Emergency request</p>
              <Sparkles size={20} className="text-amber-300" />
            </div>

            <h2 className="text-3xl md:text-4xl font-black mt-5 relative z-10">
              Fan making noise?
            </h2>

            <p className="text-slate-300 mt-4 relative z-10">
              Find available electricians nearby with ratings and estimated arrival.
            </p>

            <div className="mt-7 bg-white/10 backdrop-blur-xl rounded-3xl p-4 md:p-5 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between relative z-10">
              <div>
                <p className="font-black">Ravi Electrician</p>
                <p className="text-sm text-slate-300">
                  4.8 rating • 2.1 km away • Available
                </p>
              </div>

              <button className="bg-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-black hover:scale-105 active:scale-95 transition">
                Book
              </button>
            </div>
          </div>

          {/* Mini feature cards */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 mt-5">
            <div className="bg-slate-50 p-3 md:p-5 rounded-3xl">
              <Clock size={23} className="text-cyan-700" />
              <p className="font-black mt-3 text-sm md:text-base">Fast ETA</p>
            </div>

            <div className="bg-slate-50 p-3 md:p-5 rounded-3xl">
              <Star size={23} className="text-violet-700" />
              <p className="font-black mt-3 text-sm md:text-base">Ratings</p>
            </div>

            <div className="bg-slate-50 p-3 md:p-5 rounded-3xl">
              <ShieldCheck size={23} className="text-emerald-600" />
              <p className="font-black mt-3 text-sm md:text-base">Verified</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;