// ==========================================
// App.jsx
// Main routing file of the application.
// All pages are imported from /pages.
// ==========================================

import { Routes, Route } from "react-router-dom";

// ---------- Pages ----------
import Home from "./pages/Home";
import Services from "./pages/Services";
import WorkerProfile from "./pages/WorkerProfile";
import Booking from "./pages/Booking";
import Bookings from "./pages/Bookings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import Support from "./pages/Support";
import NotFound from "./pages/404";

function Workers() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F8FC]">
      <h1 className="text-5xl font-black">Workers Page</h1>
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* ---------- Home ---------- */}
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />

      {/* ---------- Services ---------- */}
      <Route path="/services" element={<Services />} />

      {/* ---------- Worker Profilw---------- */}
      <Route path="/worker/:id" element={<WorkerProfile />} />

      {/* ---------- Booking ---------- */}
      <Route path="/booking" element={<Booking />} />

      {/* ---------- Booking History ---------- */}
      <Route path="/bookings" element={<Bookings />} />

      {/* ---------- Authentication ---------- */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* ---------- User ---------- */}
      <Route path="/profile" element={<Profile />} />

      {/* ---------- Search ---------- */}
      <Route path="/search" element={<Search />} />

      {/* ---------- Support ---------- */}
      <Route path="/support" element={<Support />} />

      {/* ---------- 404 ---------- */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;