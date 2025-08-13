import { useEffect } from "react";
import { queryClient } from "@/lib/queryClient";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import CategoriesSection from "@/components/categories-section";
import FeaturedProducts from "@/components/featured-products";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function HomePage() {
  useEffect(() => {
    // Track page visit
    fetch("/api/analytics/visits", { method: "GET" })
      .catch(() => {}); // Silent fail
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
