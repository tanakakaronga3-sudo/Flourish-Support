
import React from 'react';
import { SectionId } from '../types';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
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
                  <a href="tel:07895522362" className="text-2xl font-bold text-white hover:text-warm-400 transition">07895 522 362</a>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-brand-800 rounded-2xl group-hover:bg-brand-700 transition">
                  <MapPin className="text-warm-400" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Areas We Cover</h4>
                  <p className="text-brand-200 leading-relaxed">
                    Bedfordshire, Central Bedfordshire, Hertfordshire, Northamptonshire & Buckinghamshire.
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

          <div className="lg:w-1/2 bg-white rounded-3xl p-8 md:p-10 text-slate-800 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-brand-900">Send a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="Jane" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="07xxx xxx xxx" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Interested In</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition bg-white">
                  <option>Elderly Care</option>
                  <option>Youth Support</option>
                  <option>Recruitment</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" placeholder="How can we help?"></textarea>
              </div>

              <button className="w-full py-4 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition shadow-lg shadow-brand-200">
                Send Enquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
