
import React, { useState } from 'react';
import { SectionId } from '../types';
import { Briefcase, UserPlus, CheckCircle2, ChevronDown, GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface JobsProps {
  onSelectInterest: (interest: string) => void;
}

const Jobs: React.FC<JobsProps> = ({ onSelectInterest }) => {
  const [selectedType, setSelectedType] = useState<'work' | 'staff' | null>(null);

  const workInfo = {
    title: "Working with Flourish Support",
    description: "Start a rewarding career where you make a genuine difference every day. We value compassion, excellence, and personal growth.",
    points: [
      "Highly Competitive Pay Rates - We value your hard work.",
      "Weekly Pay - Reliable and transparent schedules.",
      "Full Induction & Training - Specialist development programmes.",
      "Flexible Shift Patterns - Balance your life and career.",
      "Career Progression - Mentorship to senior roles.",
      "24/7 Management Support - You are never alone on shift."
    ],
    interestValue: "Recruitment / Working with Us"
  };

  const staffInfo = {
    title: "Partnering for Quality Staffing",
    description: "Finding the right person shouldn't be a gamble. We provide vetted, compassionate professionals tailored to your needs.",
    points: [
      "Enhanced DBS Checked Personnel - Safety first.",
      "Specialist Care Matching - Skill-specific staff placement.",
      "Training Compliance - Up-to-date mandatory certifications.",
      "Short & Long Term Cover - From 1-hour cover to permanent.",
      "Dedicated Account Manager - Single point of contact.",
      "Person-Centred Focus - Staff trained in dignity and autonomy."
    ],
    interestValue: "Requesting Staff / Other"
  };

  const toggleType = (type: 'work' | 'staff') => {
    setSelectedType(selectedType === type ? null : type);
  };

  return (
    <section id={SectionId.JOBS} className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-warm-600 font-bold tracking-wider text-sm uppercase mb-2 block">Recruitment & Careers</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Join Our Growing Community</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Choose an option below to learn more about how Flourish Support can partner with you.
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          
          {/* Work Option Wrapper */}
          <div className="flex flex-col gap-4">
            {/* Work Card Selector */}
            <button 
              onClick={() => toggleType('work')}
              className={`w-full group relative overflow-hidden p-8 rounded-[2rem] transition-all duration-500 text-left border-2 flex items-center justify-between ${selectedType === 'work' ? 'bg-brand-600 border-brand-600 text-white shadow-2xl' : 'bg-white border-slate-100 text-slate-800 hover:border-brand-200 shadow-lg'}`}
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${selectedType === 'work' ? 'bg-white/20' : 'bg-brand-50 text-brand-600'}`}>
                  <Briefcase size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold">I'm Looking for Work</h3>
                  <p className={`text-sm mt-1 ${selectedType === 'work' ? 'text-brand-50' : 'text-slate-500'}`}>Discover our career benefits and register your interest.</p>
                </div>
              </div>
              <div className={`transition-transform duration-300 ${selectedType === 'work' ? 'rotate-180' : ''}`}>
                 <ChevronDown size={24} />
              </div>
            </button>

            {/* Work Expanded Content */}
            <AnimatePresence>
              {selectedType === 'work' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="bg-white rounded-[2.5rem] shadow-xl border border-brand-100 p-8 md:p-12 mb-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                      <div>
                        <h4 className="text-3xl font-serif font-bold text-slate-900 mb-2">{workInfo.title}</h4>
                        <p className="text-slate-600 max-w-2xl leading-relaxed">{workInfo.description}</p>
                      </div>
                      <button 
                        onClick={() => onSelectInterest(workInfo.interestValue)}
                        className="flex-shrink-0 px-8 py-4 bg-brand-600 text-white rounded-2xl font-bold shadow-lg shadow-brand-100 hover:bg-brand-700 transition transform hover:-translate-y-1"
                      >
                        Register Interest
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {workInfo.points.map((p, i) => (
                        <div key={i} className="flex items-center space-x-4 p-5 bg-brand-50/30 rounded-2xl border border-brand-100/50">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white border border-brand-200 flex items-center justify-center text-brand-500">
                            <CheckCircle2 size={16} />
                          </div>
                          <span className="text-slate-700 font-medium">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Staff Option Wrapper */}
          <div className="flex flex-col gap-4">
            {/* Staff Card Selector */}
            <button 
              onClick={() => toggleType('staff')}
              className={`w-full group relative overflow-hidden p-8 rounded-[2rem] transition-all duration-500 text-left border-2 flex items-center justify-between ${selectedType === 'staff' ? 'bg-warm-500 border-warm-500 text-white shadow-2xl' : 'bg-white border-slate-100 text-slate-800 hover:border-warm-200 shadow-lg'}`}
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${selectedType === 'staff' ? 'bg-white/20' : 'bg-warm-50 text-warm-600'}`}>
                  <UserPlus size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold">I'm Looking for Staff</h3>
                  <p className={`text-sm mt-1 ${selectedType === 'staff' ? 'text-warm-50' : 'text-slate-500'}`}>See our rigorous vetting standards and request personnel.</p>
                </div>
              </div>
              <div className={`transition-transform duration-300 ${selectedType === 'staff' ? 'rotate-180' : ''}`}>
                 <ChevronDown size={24} />
              </div>
            </button>

            {/* Staff Expanded Content */}
            <AnimatePresence>
              {selectedType === 'staff' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="bg-white rounded-[2.5rem] shadow-xl border border-warm-100 p-8 md:p-12 mb-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                      <div>
                        <h4 className="text-3xl font-serif font-bold text-slate-900 mb-2">{staffInfo.title}</h4>
                        <p className="text-slate-600 max-w-2xl leading-relaxed">{staffInfo.description}</p>
                      </div>
                      <button 
                        onClick={() => onSelectInterest(staffInfo.interestValue)}
                        className="flex-shrink-0 px-8 py-4 bg-warm-500 text-white rounded-2xl font-bold shadow-lg shadow-warm-100 hover:bg-warm-600 transition transform hover:-translate-y-1"
                      >
                        Request Staff
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {staffInfo.points.map((p, i) => (
                        <div key={i} className="flex items-center space-x-4 p-5 bg-warm-50/30 rounded-2xl border border-warm-100/50">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white border border-warm-200 flex items-center justify-center text-warm-500">
                            <CheckCircle2 size={16} />
                          </div>
                          <span className="text-slate-700 font-medium">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Credentials / Trust Bar */}
        <div className="mt-20 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="text-slate-900" size={24} />
            <span className="font-bold text-slate-900 tracking-tight">FULLY INSURED</span>
          </div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="text-slate-900" size={24} />
            <span className="font-bold text-slate-900 tracking-tight">TRAINED & CERTIFIED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Jobs;
