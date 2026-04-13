
import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { Phone, Mail, MapPin, CheckCircle, ArrowRight, ChevronDown, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactProps {
  initialInterest?: string;
}

const Contact: React.FC<ContactProps> = ({ initialInterest = 'Home Care (Domiciliary)' }) => {
  const [interest, setInterest] = useState(initialInterest);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful receipt
    setSubmitted(true);
  };

  const handleForwardEmail = () => {
    const subject = encodeURIComponent(`Inquiry: ${interest} - ${formData.firstName} ${formData.lastName}`);
    const body = encodeURIComponent(
      `Name: ${formData.firstName} ${formData.lastName}\nPhone: ${formData.phone}\nInterest: ${interest}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@flourishsupport.uk?subject=${subject}&body=${body}`;
  };

  const contactOptions = [
    "Home Care (Domiciliary)",
    "24/7 Live-in Care",
    "Dementia Support",
    "Palliative Care",
    "Mentoring & Guidance",
    "Behavioral Support",
    "Learning Disabilities",
    "Respite for Families",
    "Recruitment / Working with Us",
    "Requesting Staff / Other"
  ];

  return (
    <section id={SectionId.CONTACT} className="py-20 bg-brand-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Get in Touch</h2>
            <p className="text-brand-100 text-lg mb-10 leading-relaxed">
              We understand that finding the right care can be overwhelming. Our team is here to answer your questions and guide you through the process. Reach out today for a friendly chat.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-brand-800 rounded-2xl group-hover:bg-brand-700 transition">
                  <Phone className="text-warm-400" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Call Us</h4>
                  <p className="text-brand-200 mb-1">Available for inquiries</p>
                  <a href="tel:01604269621" className="text-2xl font-bold text-white hover:text-warm-400 transition">01604 269 621</a>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-brand-800 rounded-2xl group-hover:bg-brand-700 transition">
                  <MapPin className="text-warm-400" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Visit Us</h4>
                  <p className="text-brand-200 leading-relaxed">
                    Brook House, Edmonds Close<br/>
                    Denington Ind Estate, Wellingborough<br/>
                    NN8 2QY
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-brand-800 rounded-2xl group-hover:bg-brand-700 transition">
                  <Mail className="text-warm-400" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Email Us</h4>
                  <p className="text-brand-200 mb-0.5">Contact us via email</p>
                  <a href="mailto:info@flourishsupport.uk" className="text-lg font-medium text-white hover:text-warm-400 transition underline decoration-brand-700 underline-offset-4">info@flourishsupport.uk</a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 bg-white rounded-3xl p-8 md:p-10 text-slate-800 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex justify-between items-start mb-8">
                    <h3 className="text-3xl font-bold text-brand-900 font-serif">Send a Message</h3>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold border border-slate-100 px-2 py-1 rounded">
                      Secured to info@flourishsupport.uk
                    </div>
                  </div>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">First Name</label>
                        <input 
                          required 
                          type="text" 
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition placeholder-slate-300" 
                          placeholder="Jane" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name</label>
                        <input 
                          required 
                          type="text" 
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition placeholder-slate-300" 
                          placeholder="Doe" 
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        required 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition placeholder-slate-300" 
                        placeholder="07xxx xxx xxx" 
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Interested In</label>
                      <div className="relative">
                        <select 
                          value={interest} 
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition bg-white appearance-none cursor-pointer"
                        >
                          {contactOptions.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                           <ChevronDown size={20} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                      <textarea 
                        rows={4} 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition placeholder-slate-300 resize-none" 
                        placeholder="How can we help?"
                      ></textarea>
                    </div>

                    <button type="submit" className="w-full py-4.5 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition shadow-xl shadow-brand-100 flex items-center justify-center space-x-3 text-lg">
                      <span>Send Enquiry</span>
                      <ArrowRight size={22} />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Enquiry Recorded!</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed max-w-sm mx-auto">
                    To ensure immediate delivery of your specific requirements, please forward this message to <strong>info@flourishsupport.uk</strong> using the button below.
                  </p>
                  
                  <div className="space-y-4">
                    <button 
                      onClick={handleForwardEmail}
                      className="w-full inline-flex items-center justify-center space-x-3 px-8 py-5 bg-brand-600 text-white rounded-2xl font-bold shadow-xl shadow-brand-100 hover:bg-brand-700 transition transform hover:-translate-y-1"
                    >
                      <Send size={24} />
                      <span className="text-lg">Forward via Email Client</span>
                    </button>
                    
                    <a 
                      href="tel:01604269621" 
                      className="w-full inline-flex items-center justify-center space-x-3 px-8 py-5 bg-warm-500 text-white rounded-2xl font-bold shadow-xl shadow-warm-100 hover:bg-warm-600 transition transform hover:-translate-y-1"
                    >
                      <Phone size={24} />
                      <span className="text-lg">Call Us Now Instead</span>
                    </a>
                  </div>
                  
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-slate-400 hover:text-slate-600 text-sm font-medium underline underline-offset-4"
                  >
                    Go back to form
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
