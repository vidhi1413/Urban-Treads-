import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Services from "@/components/Services";
import ProductGrid from "@/components/ProductGrid";
import Fabrics from "@/components/Fabrics";


import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Services />
      <ProductGrid />
      <Fabrics />
      <Footer />
    </>
  );
}