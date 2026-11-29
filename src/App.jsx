import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
// import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const scrollToSection = () => {
      const hash = window.location.hash.replace(/^#/, '');
      const path = window.location.pathname.replace(/^\/|\/$/g, '');
      const targetId = hash || path;

      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Trigger scroll after initial React render
    const timer = setTimeout(scrollToSection, 250);
    window.addEventListener('hashchange', scrollToSection);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-accent selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Work />
        <About />
        {/* Social Proof / Testimonials (hidden for now) */}
        {/* <Testimonials /> */}
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
