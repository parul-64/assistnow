// ==========================================
// Navbar Component
// Premium responsive navigation.
// Used across all main pages.
// ==========================================

import { Search, User, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `transition font-bold ${
      isActive ? "text-cyan-700" : "text-slate-600 hover:text-cyan-700"
    }`;

  return (
    <nav className="sticky top-4 z-50 w-[92%] max-w-7xl mx-auto mt-4 px-4 md:px-6 py-4 bg-white/85 backdrop-blur-xl rounded-[24px] shadow-[0_25px_80px_rgba(15,23,42,0.08)] border border-white">

      <div className="flex items-center justify-between">

        {/* Brand */}
        <Link to="/home">
          <h1 className="text-2xl font-black tracking-tight text-cyan-700">
            AssistNow
          </h1>
          <p className="text-xs text-slate-500">
            Premium local assistance
          </p>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm">
          <NavLink to="/home" className={linkStyle}>Home</NavLink>
          <NavLink to="/services" className={linkStyle}>Services</NavLink>
          <NavLink to="/bookings" className={linkStyle}>Bookings</NavLink>
          <NavLink to="/support" className={linkStyle}>Support</NavLink>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/search"
            className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center hover:bg-cyan-50 transition"
          >
            <Search size={19} className="text-slate-600" />
          </Link>

          <Link
            to="/profile"
            className="w-11 h-11 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-cyan-700 transition"
          >
            <User size={19} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden mt-5 bg-slate-50 rounded-3xl p-5 space-y-4">
          <NavLink to="/home" className={linkStyle}>Home</NavLink>
          <NavLink to="/services" className={linkStyle}>Services</NavLink>
          <NavLink to="/bookings" className={linkStyle}>Bookings</NavLink>
          <NavLink to="/support" className={linkStyle}>Support</NavLink>

          <div className="flex gap-3 pt-4">
            <Link
              to="/search"
              className="flex-1 text-center bg-white py-3 rounded-2xl font-bold"
            >
              Search
            </Link>

            <Link
              to="/profile"
              className="flex-1 text-center bg-slate-950 text-white py-3 rounded-2xl font-bold"
            >
              Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;