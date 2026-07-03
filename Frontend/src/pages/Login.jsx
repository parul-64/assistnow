// Login Page
// User authentication screen. Backend API later.

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Login() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-[34px] p-8 shadow-sm">
          <p className="text-cyan-700 font-black text-sm">LOGIN</p>
          <h1 className="text-4xl font-black mt-2">Welcome back</h1>

          <div className="mt-8 space-y-4">
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Email" />
            <input className="w-full border-2 border-slate-200 rounded-2xl p-4 outline-none" placeholder="Password" type="password" />
          </div>

          <Link
          to="/home"
          className="block text-center mt-6 w-full bg-slate-950 text-white py-4 rounded-2xl font-black hover:bg-cyan-700 transition"
          >
            Login
          </Link>

          <p className="text-center text-slate-500 mt-5">
            New user? <Link to="/signup" className="text-cyan-700 font-bold">Create account</Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Login;