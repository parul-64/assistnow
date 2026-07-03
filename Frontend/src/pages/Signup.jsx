// Signup Page
// Customer account creation screen. Worker signup can be added later.

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-[34px] p-8 shadow-sm">
          <p className="text-cyan-700 font-black text-sm">SIGNUP</p>
          <h1 className="text-4xl font-black mt-2">Create account</h1>

          <div className="mt-8 space-y-4">
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Full name" />
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Email" />
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Phone number" />
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Password" type="password" />
          </div>

          <button className="mt-6 w-full bg-slate-950 text-white py-4 rounded-2xl font-black hover:bg-cyan-700 transition">
            Create Account
          </button>

          <p className="text-center text-slate-500 mt-5">
            Already have account? <Link to="/login" className="text-cyan-700 font-bold">Login</Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Signup;