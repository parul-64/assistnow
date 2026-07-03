import { Zap, Droplets, Hammer, Home, Car, Plane } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  { name: "Electrician", desc: "Fan, wiring, switchboard", icon: Zap },
  { name: "Plumber", desc: "Leakage, taps, drainage", icon: Droplets },
  { name: "Carpenter", desc: "Furniture and fittings", icon: Hammer },
  { name: "Domestic Helper", desc: "Emergency home support", icon: Home },
  { name: "Mechanic", desc: "Coming soon", icon: Car },
  { name: "Tourist Help", desc: "Coming soon", icon: Plane },
];

function Categories() {
  const [selected, setSelected] = useState("Electrician");

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-8">
        <p className="text-cyan-700 font-black text-sm">SERVICES</p>
        <h2 className="text-4xl font-black mt-2">Choose what you need</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((item) => {
          const Icon = item.icon;
          const active = selected === item.name;

          return (
            <motion.button whileHover={{ y: -8, scale: 1.02 }} whileTap={{ scale: 0.98 }}
              key={item.name}
              onClick={() => setSelected(item.name)}
              className={`text-left p-6 rounded-[30px] border transition hover:-translate-y-1 ${
                active
                ? "bg-gradient-to-br from-cyan-50 via-white to-violet-50 text-slate-900 border-cyan-200 shadow-[0_30px_80px_rgba(14,116,144,0.14)] ring-2 ring-cyan-100 hover:ring-cyan-300"
                : "bg-white text-slate-900 shadow-sm border-white"
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  active ? "bg-cyan-700 shadow-lg" : "bg-slate-100"
                }`}
              >
                <Icon
                  size={25}
                  className={active ? "text-white" : "text-slate-800"}
                />
              </div>

              <h3 className="text-xl font-black mt-5">{item.name}</h3>
              <p className={`mt-2 ${active ? "text-slate-600" : "text-slate-500"}`}>
                {item.desc}
              </p>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 bg-white rounded-[28px] p-6 shadow-sm">
        <p className="text-sm text-slate-500">Selected service</p>
        <h3 className="text-2xl font-black mt-1">{selected}</h3>
        <p className="text-slate-600 mt-2">
          Showing nearby verified professionals for {selected}.
        </p>
      </div>
    </section>
  );
}

export default Categories;