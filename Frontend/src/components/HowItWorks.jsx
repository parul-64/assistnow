// ===============================
// How It Works Section
// Shows the basic customer journey in 3 simple steps.
// This helps users quickly understand the platform flow.
// ===============================

import { Search, UserCheck, CalendarCheck } from "lucide-react";

const steps = [
  {
    title: "Choose a service",
    desc: "Select electrician, plumber, carpenter or domestic helper based on your need.",
    icon: Search,
  },
  {
    title: "Pick a professional",
    desc: "Compare verified workers using ratings, price, distance and availability.",
    icon: UserCheck,
  },
  {
    title: "Book and relax",
    desc: "Confirm your booking and get help from a trusted local professional.",
    icon: CalendarCheck,
  },
];

function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
      <p className="text-cyan-700 font-black text-sm">PROCESS</p>
      <h2 className="text-3xl md:text-4xl font-black mt-2 mb-8">
        How it works
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="bg-white rounded-[32px] p-6 shadow-sm border border-white hover:shadow-2xl hover:-translate-y-1 transition"
            >
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                  <Icon size={25} className="text-cyan-700" />
                </div>

                <span className="text-5xl font-black text-slate-100">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-xl font-black mt-6">{step.title}</h3>
              <p className="text-slate-500 mt-3 leading-7">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;