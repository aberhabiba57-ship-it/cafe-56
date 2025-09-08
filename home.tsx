import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import MenuSection from "./MenuSection";
import LocationSection from "./LocationSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Menu Section */}
        <section id="menu-section">
          <MenuSection />
        </section>

        {/* Location Section */}
        <section id="location">
          <LocationSection />
        </section>

        {/* About Section */}
        <section id="about">
          <AboutSection />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <ContactSection />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
