// ==========================================
// Why Choose Us Section
// Explains the main reasons users should trust
// and use this platform instead of random contacts.
// ==========================================

import { ShieldCheck, Clock, Wallet, Headphones } from "lucide-react";

const reasons = [
  {
    title: "Verified Workers",
    desc: "Every professional profile includes identity verification, ratings and completed jobs.",
    icon: ShieldCheck,
  },
  {
    title: "Faster Booking",
    desc: "Users can quickly find available professionals nearby without calling multiple people.",
    icon: Clock,
  },
  {
    title: "Transparent Pricing",
    desc: "Service price ranges are shown clearly before booking to reduce confusion.",
    icon: Wallet,
  },
  {
    title: "Support Focused",
    desc: "The platform is designed to handle cancellations, complaints and service issues easily.",
    icon: Headphones,
  },
];

function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
      <div className="bg-slate-950 rounded-[42px] p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/20 blur-3xl rounded-full"></div>

        <p className="text-amber-300 font-black text-sm">WHY CHOOSE US</p>

        <h2 className="text-3xl md:text-5xl font-black mt-3 max-w-3xl">
          Built for trust, speed and reliable local support.
        </h2>

        <div className="grid md:grid-cols-4 gap-5 mt-10 relative z-10">
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-xl rounded-[28px] p-6 border border-white/10 hover:bg-white/15 transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Icon size={24} className="text-amber-300" />
                </div>

                <h3 className="text-xl font-black mt-5">{item.title}</h3>

                <p className="text-slate-300 text-sm leading-6 mt-3">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;