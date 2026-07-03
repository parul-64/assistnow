// ==========================================
// Services Page
// Detailed service listing page.
// Home page only shows overview, this page shows
// service details, common problems, ETA and pricing.
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Zap, Droplets, Hammer, Home, Wind, Car, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    name: "Electrician",
    desc: "Fan repair, wiring, switchboard and power issues.",
    problems: ["Fan Repair", "Wiring", "Switchboard", "MCB Issue"],
    price: "₹299 onwards",
    eta: "18 min",
    icon: Zap,
  },
  {
    name: "Plumber",
    desc: "Leakage, taps, drainage and bathroom fitting support.",
    problems: ["Pipe Leakage", "Tap Repair", "Drainage", "Bathroom Fitting"],
    price: "₹249 onwards",
    eta: "24 min",
    icon: Droplets,
  },
  {
    name: "Carpenter",
    desc: "Furniture repair, fittings, locks and wooden work.",
    problems: ["Furniture Repair", "Door Fitting", "Lock Repair", "Shelf Setup"],
    price: "₹349 onwards",
    eta: "30 min",
    icon: Hammer,
  },
  {
    name: "House Maid",
    desc: "Regular or urgent maid support for cleaning and basic home tasks.",
    problems: ["Daily Cleaning", "Utensils", "Mopping", "Dusting"],
    price: "₹199/hr",
    eta: "35 min",
    icon: Home,
  },
  
  {
    name: "Domestic Helper",
    desc: "Emergency household support when regular help is unavailable.",
    problems: ["Cooking Help", "Childcare Support", "Elder Help", "Emergency Backup"],
    price: "₹249/hr",
    eta: "40 min",
    icon: Home,
  },
  {
    name: "AC Repair",
    desc: "AC servicing, cooling issue, installation and gas refill.",
    problems: ["AC Service", "Cooling Issue", "Installation", "Gas Refill"],
    price: "₹499 onwards",
    eta: "45 min",
    icon: Wind,
  },

  {
    name: "Home Cleaning",
    desc: "Deep cleaning for rooms, kitchen, bathroom and full house.",
    problems: ["Bathroom Cleaning", "Kitchen Cleaning", "Sofa Cleaning", "Full Home"],
    price: "₹399 onwards",
    eta: "60 min",
    icon: Home,
  },
  {
    name: "Mechanic",
    desc: "Car and bike emergency repair support near you.",
    problems: ["Car Issue", "Bike Repair", "Battery", "Breakdown Help"],
    price: "Coming soon",
    eta: "Coming soon",
    icon: Car,
  },
];

function Services() {

  // Used to navigate between pages
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <p className="text-cyan-700 font-black text-sm">SERVICES</p>

        <h1 className="text-4xl md:text-7xl font-black mt-3 leading-tight">
          Choose the right help
          <br />
          for your problem.
        </h1>

        <p className="text-slate-600 mt-5 max-w-2xl text-base md:text-lg">
          Browse detailed service categories, common problems, estimated arrival time,
          and starting price before choosing a professional.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              viewport={{ once: true }}
              className="bg-white rounded-[34px] p-6 md:p-7 border border-white shadow-sm hover:shadow-[0_30px_90px_rgba(15,23,42,0.12)] transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 flex items-center justify-center">
                  <Icon size={26} className="text-cyan-700" />
                </div>

                <h2 className="text-2xl font-black mt-5">{service.name}</h2>

                <p className="text-slate-500 mt-3 leading-7">
                  {service.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {service.problems.map((problem) => (
                    <span
                      key={problem}
                      className="bg-slate-100 text-slate-700 px-3 py-2 rounded-full text-xs font-bold"
                    >
                      {problem}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <p className="text-xs text-slate-500">Starting price</p>
                    <p className="font-black mt-1">{service.price}</p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4">
                    <p className="text-xs text-slate-500">Estimated ETA</p>
                    <p className="font-black mt-1">{service.eta}</p>
                  </div>
                </div>

                <Link
                to="/worker/1"
                className="mt-6 w-full bg-slate-950 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-cyan-700 hover:scale-[1.02] active:scale-95 transition"
                >
                    View Professionals <ArrowRight size={18} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Services;