// ==========================================
// Roadmap Section
// Shows how the platform can grow after MVP.
// Useful for presentation, investors and future scope.
// ==========================================

const roadmap = [
  {
    phase: "Phase 1",
    title: "Core Home Services",
    items: ["Electrician", "Plumber", "Carpenter", "Domestic Helper"],
  },
  {
    phase: "Phase 2",
    title: "Trust & Experience",
    items: ["Worker Verification", "Ratings", "Booking History", "Customer Support"],
  },
  {
    phase: "Phase 3",
    title: "Expansion",
    items: ["Mechanic", "AC Repair", "Painter", "Pest Control"],
  },
  {
    phase: "Phase 4",
    title: "Smart Assistance",
    items: ["Tourist Help", "Emergency Mode", "AI Copilot", "Smart Matching"],
  },
];

function Roadmap() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
      <p className="text-violet-700 font-black text-sm">FUTURE SCOPE</p>

      <h2 className="text-3xl md:text-5xl font-black mt-2 mb-10">
        Built to grow beyond home services
      </h2>

      <div className="grid md:grid-cols-4 gap-5">
        {roadmap.map((step) => (
          <div
            key={step.phase}
            className="bg-white rounded-[30px] p-6 shadow-sm border border-white hover:shadow-2xl hover:-translate-y-1 transition"
          >
            <p className="text-cyan-700 font-black text-sm">{step.phase}</p>
            <h3 className="text-xl font-black mt-3">{step.title}</h3>

            <div className="mt-5 space-y-3">
              {step.items.map((item) => (
                <div
                  key={item}
                  className="bg-slate-50 rounded-2xl px-4 py-3 font-bold text-sm text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Roadmap;