import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import DashboardPreview from "../components/DashboardPreview";
import VideoShowcase from "../components/VideoShowcase";
import ImageGallery from "../components/ImageGallery";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <Navbar />
      <Hero />
      <Stats />
      <DashboardPreview />
      <VideoShowcase />
      <ImageGallery />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}