// ==========================================
// 404 Page
// Shows when user opens a route that does not exist.
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-24 text-center">
        <p className="text-cyan-700 font-black text-sm">404 ERROR</p>

        <h1 className="text-5xl md:text-7xl font-black mt-4">
          Page not found
        </h1>

        <p className="text-slate-500 mt-5 max-w-xl mx-auto">
          The page you are trying to open does not exist or may have been moved.
        </p>

        <Link
          to="/home"
          className="inline-block mt-8 bg-slate-950 text-white px-7 py-4 rounded-2xl font-black hover:bg-cyan-700 transition"
        >
          Go to Home
        </Link>
      </section>

      <Footer />
    </main>
  );
}

export default NotFound;