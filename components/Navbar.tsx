
import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { Menu, X, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', id: SectionId.HOME },
    { label: 'About', id: SectionId.ABOUT },
    { label: 'Services', id: SectionId.SERVICES },
    { label: 'Jobs', id: SectionId.JOBS },
    { label: 'Contact', id: SectionId.CONTACT },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection(SectionId.HOME)} 
          className="cursor-pointer flex items-center gap-2"
        >
          <div className={`w-8 h-8 rounded-full ${scrolled ? 'bg-brand-600' : 'bg-white'} flex items-center justify-center`}>
            <span className={`font-bold text-lg ${scrolled ? 'text-white' : 'text-brand-600'}`}>F</span>
          </div>
          <span className={`text-2xl font-serif font-bold ${scrolled ? 'text-slate-800' : 'text-white'}`}>
            Flourish Support
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`font-medium text-sm hover:opacity-80 transition ${scrolled ? 'text-slate-700' : 'text-white/90'}`}
            >
              {link.label}
            </button>
          ))}
          <a
            href="tel:07895522362"
            className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition ${
              scrolled 
                ? 'bg-brand-600 text-white hover:bg-brand-700' 
                : 'bg-white text-brand-900 hover:bg-white/90'
            }`}
          >
            <Phone size={16} />
            <span>07895 522 362</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-slate-800' : 'text-white'}`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 md:hidden p-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-left py-2 px-4 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
            >
              {link.label}
            </button>
          ))}
           <a
            href="tel:07895522362"
            className="block text-center py-3 bg-brand-600 text-white rounded-xl font-bold"
          >
            Call 07895 522 362
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
