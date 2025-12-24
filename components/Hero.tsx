import React from 'react';
import { SectionId } from '../types';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HOME} className="relative w-full h-[90vh] md:h-[85vh] flex items-center overflow-hidden bg-brand-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/carehero3/1920/1080" 
          alt="Carer holding hands with elderly person" 
          className="w-full h-full object-cover opacity-40"
        />
        {/* Darker gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-900/40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-30 pt-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-warm-500 text-white font-medium text-sm mb-6 shadow-sm">
              Supporting Luton & Surrounding Areas
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-md">
              Empowering Lives, <br/>
              <span className="text-brand-300">Nurturing Futures.</span>
            </h1>
            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed drop-shadow-sm max-w-xl">
              Flourish Support provides compassionate, high-quality care for both the elderly and young people. We are dedicated to helping every individual live their life to the fullest.
            </p>
            
          </motion.div>
        </div>
      </div>

      {/* Decorative Wave at bottom - Height constrained to prevent covering text */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320" 
          className="w-full h-16 md:h-32 text-slate-50 fill-current"
          preserveAspectRatio="none"
        >
          <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;