// ==========================================
// Profile Page
// User account overview UI.
// Backend later: GET /api/user/profile
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { User, Phone, Mail, MapPin } from "lucide-react";

function Profile() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-20">
        <p className="text-cyan-700 font-black text-sm">PROFILE</p>

        <h1 className="text-4xl md:text-6xl font-black mt-3">
          Your account
        </h1>

        <div className="bg-white rounded-[34px] p-8 mt-10 shadow-sm">
          <div className="w-24 h-24 rounded-[30px] bg-gradient-to-br from-cyan-600 to-violet-700 text-white flex items-center justify-center text-4xl font-black">
            P
          </div>

          <h2 className="text-3xl font-black mt-6">Parul Sharma</h2>
          <p className="text-slate-500 mt-2">Customer Account</p>

          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 items-center">
              <User className="text-cyan-700" /> Parul Sharma
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 items-center">
              <Mail className="text-cyan-700" /> parul@gmail.com
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 items-center">
              <Phone className="text-cyan-700" /> +91 98XXXXXXX
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 items-center">
              <MapPin className="text-cyan-700" /> Mathura, India
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Profile;