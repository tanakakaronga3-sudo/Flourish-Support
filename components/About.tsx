import React from 'react';
import { SectionId } from '../types';
import { CheckCircle2, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Refined Image Section */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10"
            >
              {/* Main Image Container with a specific aspect ratio for landscapes */}
              <div className="relative aspect-[4/3] md:aspect-video lg:aspect-[4/5] xl:aspect-[3/4] overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
                <img 
                  src="https://i.imgur.com/WEh1Hjj.jpeg" 
                  alt="Flourish Support Care and Community" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating Badge 1: Experience */}
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-6 -right-6 md:right-0 bg-warm-500 text-white p-5 rounded-3xl shadow-xl z-20 hidden sm:block"
              >
                <div className="flex items-center space-x-3">
                  <Award size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-tighter opacity-80">Trusted Care</p>
                    <p className="font-serif font-bold text-lg">Award Winning</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Community */}
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 z-20 hidden md:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-slate-900 leading-none">100+</p>
                    <p className="text-sm text-slate-500 font-medium">Lives Impacted</p>
                  </div>
                </div>
              </motion.div>

              {/* Background Shapes */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-100 rounded-full blur-3xl opacity-60 -z-10"></div>
              <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-warm-100 rounded-full blur-3xl opacity-60 -z-10"></div>
            </motion.div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-50 rounded-full mb-6">
                <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
                <span className="text-brand-700 font-bold tracking-widest text-xs uppercase">Your Local Care Partner</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 mb-8 leading-[1.1]">
                Nurturing Potential in <span className="text-brand-600 italic">Every Heart.</span>
              </h2>
              
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Based in the heart of Luton, Flourish Support isn't just a care agency; we are a community of dedicated professionals committed to the well-being of our neighbours. 
              </p>
              
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                We believe that care should be more than just a service—it should be a catalyst for growth. Whether we're providing complex dementia support or mentoring a young person through life's hurdles, our approach remains the same: compassionate, professional, and entirely person-centred.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Luton's Trusted Care Team",
                  "Bespoke Care Planning",
                  "Expert Youth Mentorship",
                  "Dignified End-of-Life Care"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 bg-slate-50 p-4 rounded-2xl border border-transparent hover:border-brand-200 hover:bg-white transition-all duration-300">
                    <CheckCircle2 className="text-brand-500 flex-shrink-0" size={22} />
                    <span className="text-slate-800 font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;