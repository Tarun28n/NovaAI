import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import VideoShowcase from "../components/VideoShowcase";
import DashboardPreview from "../components/DashboardPreview";
import ImageGallery from "../components/ImageGallery";
import Features from "../components/Features";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      <Hero />
      <Stats />
      <VideoShowcase />
      <DashboardPreview />
      <ImageGallery />
      <Features />
    </main>
  );
}