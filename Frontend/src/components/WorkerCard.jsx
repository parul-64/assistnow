import { useEffect, useState } from "react";
import { Star, MapPin, ShieldCheck, Clock, X } from "lucide-react";

// Temporary dummy data. Backend ready hone ke baad ye API se aayega.
const workers = [
  {
    name: "Ravi Sharma",
    role: "Electrician",
    rating: "4.8",
    jobs: "210 jobs",
    price: "₹299 onwards",
    distance: "2.1 km",
    eta: "18 min",
    skills: ["Fan Repair", "Wiring", "Switchboard"],
  },
  {
    name: "Aman Verma",
    role: "Plumber",
    rating: "4.7",
    jobs: "185 jobs",
    price: "₹249 onwards",
    distance: "3.4 km",
    eta: "24 min",
    skills: ["Leakage", "Tap Repair", "Drainage"],
  },
  {
    name: "Kiran Devi",
    role: "Domestic Helper",
    rating: "4.9",
    jobs: "160 jobs",
    price: "₹199/hr",
    distance: "1.8 km",
    eta: "15 min",
    skills: ["Cleaning", "Cooking Help", "Emergency Help"],
  },
];

function WorkerCard() {
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Booking form values
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState({});

  // Modal open hone par background scroll lock
  useEffect(() => {
    if (selectedWorker || showBooking) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedWorker, showBooking]);

  // Booking form validation
  const handleBookingConfirm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    if (!address.trim()) newErrors.address = "Address is required";
    if (!date.trim()) newErrors.date = "Booking time is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setBookingSuccess(true);
    }
  };

  const closeBookingModal = () => {
    setShowBooking(false);
    setBookingSuccess(false);
    setErrors({});
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-violet-700 font-black text-sm">TOP PROFESSIONALS</p>
      <h2 className="text-4xl font-black mt-2 mb-8">Available near you</h2>

      {/* Worker Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {workers.map((worker) => (
          <div
            key={worker.name}
            className="bg-white rounded-[34px] p-6 shadow-sm hover:shadow-[0_30px_80px_rgba(15,23,42,0.12)] transition border border-white"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-600 to-violet-700 text-white flex items-center justify-center text-2xl font-black">
                {worker.name[0]}
              </div>

              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
                <ShieldCheck size={13} /> Verified
              </span>
            </div>

            <h3 className="text-2xl font-black mt-5">{worker.name}</h3>
            <p className="text-cyan-700 font-bold">{worker.role}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="bg-slate-50 rounded-2xl p-3">
                <p className="flex items-center gap-1 font-bold">
                  <Star size={15} /> {worker.rating}
                </p>
                <p className="text-slate-500 text-xs mt-1">Rating</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3">
                <p className="font-bold">{worker.jobs}</p>
                <p className="text-slate-500 text-xs mt-1">Completed</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3">
                <p className="flex items-center gap-1 font-bold">
                  <MapPin size={15} /> {worker.distance}
                </p>
                <p className="text-slate-500 text-xs mt-1">Distance</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3">
                <p className="flex items-center gap-1 font-bold">
                  <Clock size={15} /> {worker.eta}
                </p>
                <p className="text-slate-500 text-xs mt-1">ETA</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedWorker(worker)}
              className="mt-6 w-full bg-slate-950 text-white py-4 rounded-2xl font-black hover:bg-cyan-700 hover:scale-[1.02] active:scale-95 transition"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* Worker Profile Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white max-w-lg w-full rounded-[36px] p-7 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <div className="flex justify-between items-start">
              <div>
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-600 to-violet-700 text-white flex items-center justify-center text-3xl font-black">
                  {selectedWorker.name[0]}
                </div>

                <h2 className="text-3xl font-black mt-5">
                  {selectedWorker.name}
                </h2>

                <p className="text-cyan-700 font-bold">
                  {selectedWorker.role}
                </p>
              </div>

              <button
                onClick={() => setSelectedWorker(null)}
                className="bg-slate-100 p-3 rounded-full hover:bg-slate-200 transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-slate-50 rounded-2xl p-4">
                Rating
                <br />
                <b>{selectedWorker.rating}</b>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                ETA
                <br />
                <b>{selectedWorker.eta}</b>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                Distance
                <br />
                <b>{selectedWorker.distance}</b>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                Price
                <br />
                <b>{selectedWorker.price}</b>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-black mb-3">Specialized in</p>

              <div className="flex flex-wrap gap-2">
                {selectedWorker.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-cyan-50 text-cyan-700 px-4 py-2 rounded-full font-bold text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedWorker(null);
                setShowBooking(true);
              }}
              className="mt-7 w-full bg-slate-950 text-white py-4 rounded-2xl font-black hover:bg-cyan-700 hover:scale-[1.02] active:scale-95 transition"
            >
              Book this professional
            </button>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBooking && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[60] px-4">
          <div className="bg-white max-w-lg w-full rounded-[30px] md:rounded-[36px] p-5 md:p-7 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <h2 className="text-3xl font-black mb-6">Confirm Booking</h2>

            {bookingSuccess && (
              <div className="mb-5 bg-emerald-50 text-emerald-700 p-4 rounded-2xl font-bold">
                Booking confirmed successfully. Worker will contact you soon.
              </div>
            )}

            <div className="space-y-4">
              <div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className={`w-full rounded-xl border-2 p-4 outline-none transition ${
                    errors.name ? "border-red-500" : "border-slate-300"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">! {errors.name}</p>
                )}
              </div>

              <div>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className={`w-full rounded-xl border-2 p-4 outline-none transition ${
                    errors.phone ? "border-red-500" : "border-slate-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">! {errors.phone}</p>
                )}
              </div>

              <div>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address"
                  className={`w-full rounded-xl border-2 p-4 outline-none transition ${
                    errors.address ? "border-red-500" : "border-slate-300"
                  }`}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">
                    ! {errors.address}
                  </p>
                )}
              </div>

              <div>
                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  type="datetime-local"
                  className={`w-full rounded-xl border-2 p-4 outline-none transition ${
                    errors.date ? "border-red-500" : "border-slate-300"
                  }`}
                />
                {errors.date && (
                  <p className="text-red-500 text-sm mt-1">! {errors.date}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={closeBookingModal}
                className="flex-1 border-2 border-slate-300 rounded-xl py-3 font-bold transition-all duration-300 hover:bg-slate-100 hover:border-slate-700 active:scale-95"
              >
                Cancel
              </button>

              <button
                onClick={handleBookingConfirm}
                className="flex-1 bg-slate-900 text-white rounded-xl py-3 font-bold transition-all duration-300 hover:bg-cyan-600 hover:scale-105 hover:shadow-xl active:scale-95"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default WorkerCard;