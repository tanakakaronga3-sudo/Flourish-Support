import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2, Heart, Home, Flower, Info, Mail } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { SectionId } from '../types';

const AICarePlanner: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ text: string; imageUrl: string } | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResult(null);
    try {
      const data = await geminiService.generateCareVision(prompt);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const forwardToEmail = () => {
    if (!result) return;
    const subject = encodeURIComponent("New Care Vision Inquiry - Flourish Support");
    const body = encodeURIComponent(
      `Hello Flourish Support Team,\n\nI have generated a Care Vision on your website for: "${prompt}"\n\nGenerated Roadmap:\n${result.text}\n\nI would like to discuss this further.`
    );
    window.location.href = `mailto:info@flourishsupport.uk?subject=${subject}&body=${body}`;
  };

  return (
    <section id={SectionId.PLANNER} className="py-24 bg-brand-50/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-100 rounded-full mb-6">
              <Sparkles className="text-brand-600" size={18} />
              <span className="text-brand-700 font-bold tracking-widest text-xs uppercase">AI Care Visionary</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Visualize Your Support Journey</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Describe the care environment or specific needs you're looking for, and let Florence help you visualize a path to flourishing.
            </p>
          </div>

          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-brand-100 flex flex-col lg:flex-row">
            {/* Input Panel */}
            <div className="lg:w-1/3 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/50">
              <h3 className="text-2xl font-serif font-bold text-slate-800 mb-6">Tell us your story</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Who are we supporting?</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. My grandmother who loves her garden and needs help with morning routines..."
                    className="w-full h-40 px-5 py-4 rounded-2xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition resize-none bg-white"
                  />
                </div>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition shadow-xl shadow-brand-100 flex items-center justify-center space-x-3 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Visualizing...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Vision</span>
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Info size={14} />
                  {/* Corrected text to be version-agnostic and more accurate */}
                  <span>Powered by Gemini Intelligence</span>
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="lg:w-2/3 p-8 md:p-12 min-h-[500px] flex items-center justify-center relative bg-white">
              <AnimatePresence mode="wait">
                {!result && !isGenerating ? (
                  <motion.div 
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-300">
                      <Heart size={40} />
                    </div>
                    <p className="text-slate-400 font-medium">Your personalized care vision will appear here.</p>
                  </motion.div>
                ) : isGenerating ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-4"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-brand-100 border-t-brand-600 rounded-full animate-spin mx-auto" />
                      <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-600" size={20} />
                    </div>
                    <p className="text-brand-600 font-bold animate-pulse">Designing your care roadmap...</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full space-y-8"
                  >
                    <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-video relative group">
                      <img src={result?.imageUrl} alt="Care Vision" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6">
                        <div className="flex items-center space-x-3 text-white">
                          <Home size={20} />
                          <span className="font-semibold">Nurturing Environment Concept</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <div className="flex items-center space-x-2 mb-4">
                        <Flower className="text-warm-500" size={20} />
                        <h4 className="font-serif font-bold text-slate-800 text-lg">Your Bespoke Roadmap</h4>
                      </div>
                      <div className="text-slate-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
                        {result?.text}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={forwardToEmail}
                        className="flex-1 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition shadow-xl shadow-brand-100 flex items-center justify-center space-x-3"
                      >
                        <Mail size={20} />
                        <span>Email this Vision to the Team</span>
                      </button>
                      <button 
                        onClick={() => {
                          const el = document.getElementById(SectionId.CONTACT);
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="flex-1 py-4 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-2xl hover:border-brand-500 hover:text-brand-600 transition flex items-center justify-center space-x-2"
                      >
                        <span>Discuss with Consultant</span>
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AICarePlanner;
