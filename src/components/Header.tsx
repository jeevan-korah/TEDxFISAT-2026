import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import logo from "../../public/logo-white.png";


export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="text-2xl tracking-tight font-bold">
            {/* <span className="text-white">TED</span>
            <span className="text-[#FF2B06]">x</span>
            <span className="text-white">FISAT</span> */}
            <img
          src={logo}
          alt="TEDx College Logo"
          className="h-10 w-auto"
        />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-white/80 hover:text-white transition-colors font-light"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('speakers')}
              className="text-white/80 hover:text-white transition-colors font-light"
            >
              Speakers
            </button>
            <button
              onClick={() => scrollToSection('schedule')}
              className="text-white/80 hover:text-white transition-colors font-light"
            >
              Schedule
            </button>
            <button
              onClick={() => scrollToSection('venue')}
              className="text-white/80 hover:text-white transition-colors font-light"
            >
              Venue
            </button>
            <Button
              onClick={() => scrollToSection('register')}
              className="bg-[#FF2B06] hover:bg-[#E02505] text-white font-bold"
            >
              Get Tickets
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('about')}
              className="text-white/80 hover:text-white transition-colors text-left font-light"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('speakers')}
              className="text-white/80 hover:text-white transition-colors text-left font-light"
            >
              Speakers
            </button>
            <button
              onClick={() => scrollToSection('schedule')}
              className="text-white/80 hover:text-white transition-colors text-left font-light"
            >
              Schedule
            </button>
            <button
              onClick={() => scrollToSection('venue')}
              className="text-white/80 hover:text-white transition-colors text-left font-light"
            >
              Venue
            </button>
            <Button
              onClick={() => scrollToSection('register')}
              className="bg-[#FF2B06] hover:bg-[#E02505] text-white w-full font-bold"
            >
              Get Tickets
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}