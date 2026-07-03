// ==========================================
// Footer Component
// Premium footer used across all pages.
// Contains company info, service links and support links.
// ==========================================

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-4 md:px-6 py-14">
      <div className="bg-slate-950 text-white rounded-[38px] p-8 md:p-12">
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-black text-cyan-400">
              AssistNow
            </h2>
            <p className="text-slate-400 mt-4 leading-7">
              A trusted marketplace for local professionals and emergency home assistance.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-black mb-4">Services</h3>
            <div className="space-y-3 text-slate-400">
              <p>Electrician</p>
              <p>Plumber</p>
              <p>House Maid</p>
              <p>AC Repair</p>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-black mb-4">Company</h3>
            <div className="space-y-3 text-slate-400">
              <Link to="/home" className="block hover:text-white transition">Home</Link>
              <Link to="/services" className="block hover:text-white transition">Services</Link>
              <Link to="/bookings" className="block hover:text-white transition">Bookings</Link>
              <Link to="/support" className="block hover:text-white transition">Support</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black mb-4">Support</h3>
            <div className="space-y-3 text-slate-400">
              <p>help@assistnow.com</p>
              <p>Available support</p>
              <p>Customer safety first</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-4 text-slate-500 text-sm">
          <p>© 2026 AssistNow. All rights reserved.</p>
          <p>Privacy Policy • Terms & Conditions</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;