// ==========================================
// Support Page
// Help and support UI for customers.
// Backend later: tickets, chat, complaints.
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { HelpCircle, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  "How do I book a service?",
  "Can I cancel a booking?",
  "How are workers verified?",
  "What payment options are available?",
];

function Support() {
    const [openFaq, setOpenFaq] = useState(null);
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-20">
        <p className="text-cyan-700 font-black text-sm">SUPPORT</p>

        <h1 className="text-4xl md:text-6xl font-black mt-3">
          How can we help?
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white rounded-[30px] p-6 shadow-sm">
            <Phone className="text-cyan-700" />
            <h3 className="text-xl font-black mt-4">Call Support</h3>
            <p className="text-slate-500 mt-2">Talk to support team.</p>
          </div>

          <div className="bg-white rounded-[30px] p-6 shadow-sm">
            <Mail className="text-cyan-700" />
            <h3 className="text-xl font-black mt-4">Email Help</h3>
            <p className="text-slate-500 mt-2">Send your issue details.</p>
          </div>

          <div className="bg-white rounded-[30px] p-6 shadow-sm">
            <MessageCircle className="text-cyan-700" />
            <h3 className="text-xl font-black mt-4">Live Chat</h3>
            <p className="text-slate-500 mt-2">Future chat support.</p>
          </div>
        </div>

        <div className="bg-white rounded-[34px] p-8 mt-10 shadow-sm">
          <h2 className="text-3xl font-black mb-6">FAQs</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
                <div key={faq} className="bg-slate-50 rounded-2xl overflow-hidden">
                    <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-3 p-4 font-bold text-left"
                    >
                        <span className="flex items-center gap-3">
                            <HelpCircle size={20} className="text-cyan-700" />
                            {faq}
                        </span>
                        <span>{openFaq === index ? "-" : "+"}</span>
                    </button>
                    
                    {openFaq === index && (
                        <p className="px-4 pb-4 text-slate-500">
                            This feature will be connected with backend support system later.
                            </p>
                    )}
                </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Support;