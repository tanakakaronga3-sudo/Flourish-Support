import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 text-center md:text-left md:flex justify-between items-center">
        <div className="mb-6 md:mb-0">
          <h2 className="text-2xl font-serif font-bold text-white mb-2">Flourish Support</h2>
          <p className="max-w-xs">Compassionate care in Luton, dedicated to enriching the lives of the elderly and young people.</p>
        </div>
        
        <div className="text-sm">
          <p>&copy; {new Date().getFullYear()} Flourish Support. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;