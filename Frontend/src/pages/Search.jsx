// ==========================================
// Search Page
// Functional frontend search.
// Backend later: GET /api/search?query=...
// ==========================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const searchItems = [
  "Electrician",
  "Plumber",
  "House Maid",
  "AC Repair",
  "Mechanic",
  "Home Cleaning",
  "Carpenter",
  "Painter",
  "Pest Control",
  "Water Purifier",
  "Appliance Repair",
];

function Search() {
  const [query, setQuery] = useState("");

  const filteredItems = searchItems.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 md:px-6 py-20">
        <p className="text-cyan-700 font-black text-sm">SEARCH</p>

        <h1 className="text-4xl md:text-6xl font-black mt-3">
          Find services faster
        </h1>

        <div className="bg-white rounded-[34px] p-6 mt-10 shadow-sm">
          <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-5 py-4">
            <SearchIcon className="text-cyan-700" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent outline-none w-full"
              placeholder="Search electrician, plumber, maid, mechanic..."
            />
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <Link
                  to="/services"
                  key={item}
                  className="bg-slate-50 rounded-2xl p-5 font-black hover:bg-cyan-50 hover:text-cyan-700 transition"
                >
                  {item}
                </Link>
              ))
            ) : (
              <p className="text-slate-500 md:col-span-3">
                No service found.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Search;