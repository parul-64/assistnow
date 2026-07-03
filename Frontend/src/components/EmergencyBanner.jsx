// ==========================================
// Emergency Banner Section
// Highlights urgent booking use-cases like
// fan issue, pipe leakage, maid absence etc.
// ==========================================

import { ArrowRight, AlertTriangle } from "lucide-react";

function EmergencyBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
      <div className="rounded-[42px] bg-gradient-to-br from-cyan-700 via-slate-950 to-violet-900 p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 blur-3xl rounded-full"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full font-bold text-sm">
              <AlertTriangle size={18} />
              Emergency Assistance
            </div>

            <h2 className="text-3xl md:text-5xl font-black mt-6 leading-tight">
              Need urgent help at home?
            </h2>

            <p className="text-slate-200 mt-5 leading-8 max-w-xl">
              Whether your fan is making noise, pipe is leaking, or domestic help is unavailable, users can quickly find nearby verified professionals.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-[32px] p-6 border border-white/10">
            <p className="text-slate-300 text-sm">Example emergency</p>
            <h3 className="text-2xl font-black mt-2">Fan making noise</h3>

            <div className="mt-5 space-y-3">
              <div className="bg-white/10 rounded-2xl p-4">Possible service: Electrician</div>
              <div className="bg-white/10 rounded-2xl p-4">Estimated urgency: Medium</div>
              <div className="bg-white/10 rounded-2xl p-4">Suggested action: Book nearest available worker</div>
            </div>

            <button className="mt-6 bg-amber-400 text-slate-950 px-6 py-4 rounded-2xl font-black flex items-center gap-2">
              Start Emergency Booking <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EmergencyBanner;