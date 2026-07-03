// ==========================================
// Floating Emergency Help Button
// Opens quick help modal for urgent situations.
// Future: AI Copilot / live support integration.
// ==========================================

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Link } from "react-router-dom";

function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[100] w-16 h-16 rounded-full bg-gradient-to-br from-cyan-600 to-violet-700 text-white shadow-[0_20px_60px_rgba(14,116,144,.35)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
      >
        <MessageCircle size={28} />
      </button>

      {open && (
        <div className="fixed inset-0 z-[120] bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-[32px] p-7 shadow-[0_40px_120px_rgba(0,0,0,.25)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-cyan-700 font-black text-sm">QUICK HELP</p>
                <h2 className="text-3xl font-black mt-2">
                  Need urgent assistance?
                </h2>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="bg-slate-100 p-3 rounded-full hover:bg-slate-200 transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {["Electrician", "Plumber", "House Maid", "Mechanic"].map(
                (item) => (
                  <Link
                    key={item}
                    to="/services"
                    className="block bg-slate-50 rounded-2xl p-4 font-bold hover:bg-cyan-50 hover:text-cyan-700 transition"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FloatingChat;