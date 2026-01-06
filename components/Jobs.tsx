
import React, { useState, useRef } from 'react';
import { SectionId } from '../types';
import { Briefcase, UserPlus, CheckCircle2, ChevronDown, GraduationCap, ShieldCheck, X, Upload, Send, CheckCircle, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface JobsProps {
  onSelectInterest: (interest: string) => void;
}

type FormType = 'work' | 'staff';

const Jobs: React.FC<JobsProps> = ({ onSelectInterest }) => {
  const [selectedType, setSelectedType] = useState<'work' | 'staff' | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<FormType>('work');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    message: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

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
    ]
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
    ]
  };

  const toggleType = (type: 'work' | 'staff') => {
    setSelectedType(selectedType === type ? null : type);
  };

  const openModal = (type: FormType) => {
    setModalType(type);
    setModalOpen(true);
    setIsSuccess(false);
    setFileName(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleForwardRecruitment = () => {
    const subject = encodeURIComponent(`${modalType === 'work' ? 'Job Application' : 'Staffing Request'}: ${formData.role} - ${formData.name}`);
    const body = encodeURIComponent(
      `Type: ${modalType}\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nRole/Staff Type: ${formData.role}\n\nNotes:\n${formData.message}\n\n${fileName ? `(CV Attachment included in web session: ${fileName})` : ''}`
    );
    window.location.href = `mailto:info@flourishsupport.uk?subject=${subject}&body=${body}`;
  };

  const roles = [
    "Support Worker",
    "Live-in Nurse",
    "Domiciliary Care (Dom Care)",
    "Mental Health Nurse",
    "Healthcare Assistant",
    "Senior Care Assistant",
    "Other Specialist Role"
  ];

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
                        onClick={() => openModal('work')}
                        className="flex-shrink-0 px-8 py-4 bg-brand-600 text-white rounded-2xl font-bold shadow-lg shadow-brand-100 hover:bg-brand-700 transition transform hover:-translate-y-1"
                      >
                        Start Application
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
                        onClick={() => openModal('staff')}
                        className="flex-shrink-0 px-8 py-4 bg-warm-500 text-white rounded-2xl font-bold shadow-lg shadow-warm-100 hover:bg-warm-600 transition transform hover:-translate-y-1"
                      >
                        Request Personnel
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

      {/* RECRUITMENT MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className={`p-6 md:p-8 flex justify-between items-center ${modalType === 'work' ? 'bg-brand-600' : 'bg-warm-500'} text-white`}>
                <div>
                  <h3 className="text-2xl font-serif font-bold">
                    {modalType === 'work' ? 'Join Our Care Team' : 'Request Specialist Staff'}
                  </h3>
                  <p className="text-sm opacity-90">Send directly to info@flourishsupport.uk</p>
                </div>
                <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition">
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-8 md:p-10 max-h-[75vh] overflow-y-auto">
                {!isSuccess ? (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="John Smith" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                        <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="john@example.com" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                        <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="07xxx xxx xxx" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          {modalType === 'work' ? 'Desired Role' : 'Staff Type Required'}
                        </label>
                        <select required value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition bg-white">
                          <option value="">Select a role...</option>
                          {roles.map(role => (
                            <option key={role} value={role}>{role}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {modalType === 'work' && (
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Upload CV</label>
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-brand-400 hover:bg-brand-50/30 transition group"
                        >
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange}
                            className="hidden" 
                            accept=".pdf,.doc,.docx"
                          />
                          <Upload className="text-slate-400 group-hover:text-brand-500 mb-2" size={32} />
                          <p className="text-sm text-slate-600 font-medium">
                            {fileName ? fileName : 'Click to select or drag and drop your CV'}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">PDF, DOC, DOCX (Max 5MB)</p>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Information</label>
                      <textarea rows={3} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition resize-none" placeholder={modalType === 'work' ? 'Tell us about your experience...' : 'Details about your staffing requirements...'}></textarea>
                    </div>

                    <button 
                      disabled={isSubmitting}
                      type="submit" 
                      className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-xl transition flex items-center justify-center space-x-3 ${modalType === 'work' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-warm-500 hover:bg-warm-600'} disabled:opacity-50`}
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Review & Finish</span>
                          <Send size={20} />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12">
                    <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${modalType === 'work' ? 'bg-brand-100 text-brand-600' : 'bg-warm-100 text-warm-500'}`}>
                      <CheckCircle size={48} />
                    </div>
                    <h4 className="text-3xl font-serif font-bold text-slate-900 mb-4">Inquiry Prepared!</h4>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto">
                      Please use the button below to forward your details to <strong>info@flourishsupport.uk</strong>. This ensures we receive your application directly.
                    </p>
                    <div className="flex flex-col gap-4">
                      <button 
                        onClick={handleForwardRecruitment}
                        className={`w-full py-5 rounded-2xl text-white font-bold text-lg shadow-xl flex items-center justify-center space-x-3 transition ${modalType === 'work' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-warm-500 hover:bg-warm-600'}`}
                      >
                        <Mail size={24} />
                        <span>Forward via Email Client</span>
                      </button>
                      <button 
                        onClick={() => setModalOpen(false)}
                        className="text-slate-400 font-semibold hover:text-slate-600 transition"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Jobs;
