// ==========================================
// Customer Reviews Section
// Shows real user experience and builds trust.
// Dummy data for now. Backend API later.
// ==========================================

import { Star } from "lucide-react";

const reviews = [
  {
    name: "Anjali Gupta",
    service: "Electrician",
    rating: 5,
    review:
      "Excellent service. Electrician arrived within 20 minutes and fixed everything professionally.",
  },
  {
    name: "Rahul Mehta",
    service: "Plumber",
    rating: 5,
    review:
      "Very smooth booking experience. Transparent pricing and polite worker.",
  },
  {
    name: "Priya Sharma",
    service: "Domestic Helper",
    rating: 5,
    review:
      "Loved the clean interface and verified professionals. Definitely recommended.",
  },
];

function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">

      <p className="text-cyan-700 font-black text-sm">
        CUSTOMER REVIEWS
      </p>

      <h2 className="text-4xl font-black mt-2 mb-10">
        What people are saying
      </h2>

      <div className="grid md:grid-cols-3 gap-7">

        {reviews.map((item) => (

          <div
            key={item.name}
            className="bg-white rounded-[30px] p-7 shadow-sm hover:shadow-[0_25px_80px_rgba(15,23,42,.12)] transition duration-300 hover:-translate-y-2"
          >

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-600 to-violet-700 text-white flex items-center justify-center text-2xl font-black">
                {item.name[0]}
              </div>

              <div>
                <h3 className="font-black">
                  {item.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {item.service}
                </p>
              </div>

            </div>

            <div className="flex gap-1 mt-6">

              {[1,2,3,4,5].map((i)=>(
                <Star
                  key={i}
                  size={18}
                  fill="#facc15"
                  color="#facc15"
                />
              ))}

            </div>

            <p className="text-slate-600 mt-5 leading-7">
              "{item.review}"
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Reviews;