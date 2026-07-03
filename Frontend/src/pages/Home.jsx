import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import WorkerCard from "../components/WorkerCard";
import PopularServices from "../components/PopularServices";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import Reviews from "../components/Reviews";
import WhyChooseUs from "../components/WhyChooseUs";
import EmergencyBanner from "../components/EmergencyBanner";
import Roadmap from "../components/Roadmap";
import FloatingChat from "../components/FloatingChat";
import ScrollTop from "../components/ScrollTop";

function Home() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900 overflow-hidden">
      <Navbar />
      <Hero />
      <Categories />
      <WorkerCard />
      <PopularServices />
      <HowItWorks />
      <Reviews />
      <WhyChooseUs />
      <EmergencyBanner />
      <Roadmap />
      <Footer />
      <ScrollTop />
      <FloatingChat />
    </main>
  );
}

export default Home;