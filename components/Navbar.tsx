import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: SectionId) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Accounting for fixed header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Home', id: SectionId.HOME },
    { label: 'About', id: SectionId.ABOUT },
    { label: 'Services', id: SectionId.SERVICES },
    { label: 'Jobs', id: SectionId.JOBS },
    { label: 'Contact', id: SectionId.CONTACT },
  ];

  const LOGO_URL = "https://storage.googleapis.com/my-website-assets-12345/Flourish%20Support%20Limited%20Logo.jpg";

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-white shadow-md py-3 md:py-4">
      <div className="container mx-auto pl-5 pr-4 md:px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div 
          onClick={() => scrollToSection(SectionId.HOME)} 
          className="cursor-pointer flex items-center"
        >
          <img 
            src={LOGO_URL} 
            alt="Flourish Support Limited" 
            className="h-[34px] md:h-[44px] w-auto object-contain"
            style={{ display: 'block' }}
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id as SectionId)}
              className="font-semibold text-sm text-brand-900 hover:text-brand-600 transition"
            >
              {link.label}
            </button>
          ))}
          <a
            href="tel:01604269621"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition bg-brand-600 text-white hover:bg-brand-700 shadow-sm"
          >
            <Phone size={16} />
            <span>01604 269 621</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-brand-900 hover:bg-slate-50 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 md:hidden p-4 flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id as SectionId)}
                className="text-left py-3 px-4 text-brand-900 hover:bg-brand-50 rounded-xl font-semibold transition"
              >
                {link.label}
              </button>
            ))}
             <a
              href="tel:01604269621"
              className="flex items-center justify-center gap-2 py-4 bg-brand-600 text-white rounded-xl font-bold shadow-lg"
            >
              <Phone size={20} />
              <span>Call 01604 269 621</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;