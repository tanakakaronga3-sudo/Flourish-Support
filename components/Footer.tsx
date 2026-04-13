import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col items-start">
            <div className="mb-6">
              <h3 className="text-xl font-serif font-bold text-white tracking-tight">
                Flourish Support Limited
              </h3>
            </div>
            <p className="max-w-xs text-sm leading-relaxed">
              Compassionate care dedicated to enriching the lives of the elderly and young people across the Home Counties.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end text-sm">
            <div className="flex space-x-6 mb-4">
              <a href="mailto:info@flourishsupport.uk" className="hover:text-white transition">info@flourishsupport.uk</a>
              <a href="tel:01604269621" className="hover:text-white transition">01604 269 621</a>
            </div>
            <p className="mb-2">&copy; {new Date().getFullYear()} Flourish Support Limited. All rights reserved.</p>
            <div className="flex space-x-4 opacity-60">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;