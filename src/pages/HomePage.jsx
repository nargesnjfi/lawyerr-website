// src/pages/HomePage.jsx
import Navbar from "../components/common/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Contact from "../components/sections/Contact";
import Footer from "../components/common/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="services">
        <Services />
      </section>

      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}
