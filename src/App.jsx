import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import SecuritySection from './components/SecuritySection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <Features />
      <Testimonials />
      <SecuritySection />
      <Footer />
    </div>
  )
}

export default App;