import './App.css'
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import Footer from "./components/Footer.jsx";
import GallerySection from "./components/GallerySection.jsx";
import ContactSection from "./components/ContactSection.jsx";

function App() {

  return (
      <div className="min-h-screen bg-white overflow-x-hidden w-full">
          <Navbar />
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <GallerySection />
          <TestimonialsSection />
          <ContactSection />
          <Footer />
      </div>
  )
}

export default App
