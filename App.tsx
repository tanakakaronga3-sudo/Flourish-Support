import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Jobs from './components/Jobs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import { SectionId } from './types';

function App() {
  const [preSelectedInterest, setPreSelectedInterest] = useState<string>('Home Care (Domiciliary)');

  const handleInterestSelection = (interest: string) => {
    setPreSelectedInterest(interest);
    const element = document.getElementById(SectionId.CONTACT);
    if (element) {
      // Small timeout to ensure state synchronization before scrolling
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectInterest={handleInterestSelection} />
        <Jobs onSelectInterest={handleInterestSelection} />
        
        {/* Call to Action Banner */}
        <section className="bg-warm-500 py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <h2 className="text-3xl font-serif font-bold mb-4">Ready to find the perfect support?</h2>
            <p className="text-xl mb-8 opacity-90">Our team is ready to discuss how we can help your family flourish.</p>
            <div className="flex justify-center gap-4">
              <a href="tel:07895522362" className="px-8 py-3 bg-white text-warm-600 font-bold rounded-full shadow-lg hover:bg-slate-50 transition transform hover:-translate-y-1">
                Call 07895 522 362
              </a>
            </div>
          </div>
        </section>

        <Contact initialInterest={preSelectedInterest} />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

export default App;