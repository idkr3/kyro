import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import GallerySection from "@/components/GallerySection";
import OnOffSection from "@/components/OnOffSection";
import PaddlesSection from "@/components/PaddlesSection";
import TechnologySection from "@/components/TechnologySection";
import StoreSection from "@/components/StoreSection";
import SocialsSection from "@/components/SocialsSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ManifestoSection />
      <GallerySection />
      <OnOffSection />
      <PaddlesSection />
      <TechnologySection />
      <StoreSection />
      <SocialsSection />
      <Footer />
    </main>
  );
}
