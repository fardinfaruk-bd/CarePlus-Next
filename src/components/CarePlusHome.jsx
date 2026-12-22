"use client";

import { useState } from "react";
import Navbar from "@/components/Homepage/Navbar";
import HeroSection from "@/components/Homepage/HeroSection";
import SpecialtiesSection from "@/components/Homepage/SpecialtiesSection";
import FeaturedDoctorsSection from "@/components/Homepage/FeaturedDoctorsSection";
import HowItWorksSection from "@/components/Homepage/HowItWorksSection";
import WhyChooseSection from "@/components/Homepage/WhyChooseSection";
import TestimonialsSection from "@/components/Homepage/TestimonialsSection";
import BookingCtaSection from "@/components/Homepage/BookingCtaSection";
import Footer from "@/components/Homepage/Footer";

export default function CarePlusHome() {
  const [searchFilters, setSearchFilters] = useState({
    query: "",
    location: "",
  });

  const handleSearch = ({ query, location }) => {
    setSearchFilters({ query, location });
  };

  const handleSelectSpecialty = (specialtyName) => {
    setSearchFilters({ query: specialtyName, location: "" });
  };

  const handleClearFilters = () => {
    setSearchFilters({ query: "", location: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main id="top" className="flex-1">
        <HeroSection onSearch={handleSearch} />
        <SpecialtiesSection onSelectSpecialty={handleSelectSpecialty} />
        <FeaturedDoctorsSection
          searchFilters={searchFilters}
          onClearFilters={handleClearFilters}
        />
        <HowItWorksSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <BookingCtaSection />
      </main>

      <Footer />
    </div>
  );
}
