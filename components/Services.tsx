import React, { useState } from 'react';
import { SectionId, ServiceItem } from '../types';
import { HeartHandshake, User, Users, Brain, Activity, Clock, Home, GraduationCap, ArrowLeft, CheckCircle2, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * IMAGE CONFIGURATION
 * -------------------
 * Paste your direct Imgur links (ending in .jpg or .png) inside the quotes below.
 * Example: homeCare: "https://i.imgur.com/AbCdEfG.jpg",
 */
const SERVICE_IMAGES = {
  // Elderly Care Images
  homeCare: "https://i.imgur.com/JL7qkWR.jpg", 
  liveIn: "https://i.imgur.com/pKt5E4U.jpg",
  dementia: "https://i.imgur.com/30FnJSq.jpg",
  palliative: "https://i.imgur.com/cZQqauk.jpg",
  
  // Youth Support Images
  mentoring: "https://i.imgur.com/vuRhm1i.jpg",
  behavioral: "https://i.imgur.com/yGzefIl.jpg",
  learning: "https://i.imgur.com/0tvlJG1.jpg",
  respite: "https://i.imgur.com/9TYsSYD.jpg",
};

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const elderlyServices: ServiceItem[] = [
    { 
      id: 'home-care',
      title: "Home Care (Domiciliary)", 
      description: "Assistance with daily routines to maintain independence in the comfort of home.",
      icon: <Home size={24} />,
      category: 'elderly',
      imageUrl: SERVICE_IMAGES.homeCare,
      fullDescription: [
        "Our Domiciliary Care services are designed to help you or your loved ones maintain independence while living in the comfort of your own home. We understand that asking for help can be difficult, which is why our approach is centred on dignity, respect, and enabling you to live life on your terms.",
        "From assistance with morning routines and meal preparation to medication reminders and light housekeeping, our carers adapt to your schedule. We don't just complete tasks; we build relationships, ensuring that every visit brings a friendly face and a helping hand."
      ],
      features: [
        "Personal care (washing, dressing, grooming)",
        "Medication management and prompts",
        "Meal preparation and nutrition support",
        "Light housekeeping and domestic tasks",
        "Companionship and community access"
      ]
    },
    { 
      id: 'live-in',
      title: "24/7 Live-in Care", 
      description: "Continuous support for those who need round-the-clock assistance and companionship.",
      icon: <Clock size={24} />,
      category: 'elderly',
      imageUrl: SERVICE_IMAGES.liveIn,
      fullDescription: [
        "Live-in care is a comforting alternative to a residential care home, allowing you to stay in your cherished surroundings with one-to-one support available 24 hours a day. Our dedicated live-in carers move into your home to provide constant reassurance, safety, and companionship.",
        "This service is ideal for individuals with higher dependency needs or couples who wish to stay together but require support. Your live-in carer becomes a trusted companion, handling everything from complex care needs to managing the household, ensuring peace of mind for the whole family."
      ],
      features: [
        "One-to-one 24-hour support",
        "Continuity of lifestyle and routine",
        "Complex care management",
        "Pet-friendly care options",
        "Peace of mind for family members"
      ]
    },
    { 
      id: 'dementia',
      title: "Dementia Support", 
      description: "Specialised care designed to support memory, safety, and emotional well-being.",
      icon: <Brain size={24} />,
      category: 'elderly',
      imageUrl: SERVICE_IMAGES.dementia,
      fullDescription: [
        "Living with dementia presents unique challenges, but with the right support, it is possible to live well. Our dementia care specialists are trained to understand the different stages of the condition and the emotional impact it has on individuals and their families.",
        "We focus on 'person-centred' care, which means we see the person, not the condition. By maintaining familiar routines, creating a safe environment, and engaging in stimulating activities like memory boxes or music therapy, we help reduce anxiety and promote moments of joy."
      ],
      features: [
        "Specialised dementia-trained carers",
        "Memory support and cognitive stimulation",
        "Safety assessments and wandering prevention",
        "Emotional support for families",
        "Management of changing behaviours"
      ]
    },
    { 
      id: 'palliative',
      title: "Palliative Care", 
      description: "Compassionate end-of-life care focusing on comfort and dignity.",
      icon: <HeartHandshake size={24} />,
      category: 'elderly',
      imageUrl: SERVICE_IMAGES.palliative,
      fullDescription: [
        "Our Palliative Care service is delivered with the utmost sensitivity, focusing on managing symptoms and maintaining quality of life during difficult times. We work closely with district nurses and GPs to ensure a seamless support network.",
        "We believe that every moment matters. Our carers provide not just physical support, but emotional and spiritual comfort, ensuring dignity and respect are upheld until the very end. We are there to hold a hand, listen, and support the family through the bereavement process."
      ],
      features: [
        "Pain and symptom management support",
        "Emotional and spiritual support",
        "Personal hygiene and comfort care",
        "Respite for family caregivers",
        "Rapid response availability"
      ]
    },
  ];

  const youthServices: ServiceItem[] = [
    { 
      id: 'mentoring',
      title: "Mentoring & Guidance", 
      description: "Positive role models helping young people navigate life's challenges.",
      icon: <Users size={24} />,
      category: 'youth',
      imageUrl: SERVICE_IMAGES.mentoring,
      fullDescription: [
        "Our Youth Mentoring programme connects young people with relatable, positive role models who can guide them through the transition to adulthood. Whether dealing with peer pressure, school difficulties, or lack of confidence, our mentors are there to listen without judgement.",
        "We focus on building self-esteem and resilience. Through regular one-to-one sessions, we help young people set personal goals, explore their interests, and develop the social skills necessary to thrive in the wider community."
      ],
      features: [
        "Goal setting and life planning",
        "Confidence and self-esteem building",
        "Educational and career guidance",
        "Social skills development",
        "Emotional outlet and safe space"
      ]
    },
    { 
      id: 'behavioral',
      title: "Behavioral Support", 
      description: "Strategies to manage complex behaviors and promote emotional regulation.",
      icon: <Activity size={24} />,
      category: 'youth',
      imageUrl: SERVICE_IMAGES.behavioral,
      fullDescription: [
        "We support young people with complex emotional and behavioural needs, including those with EBD (Emotional and Behavioural Difficulties). Our approach is grounded in Positive Behaviour Support (PBS), focusing on understanding the triggers behind behaviours rather than just managing the symptoms.",
        "Our highly trained staff work to create structured, consistent environments where young people feel safe to express themselves. We teach self-regulation techniques and coping mechanisms that empower them to manage their own emotions constructively."
      ],
      features: [
        "Positive Behaviour Support (PBS) strategies",
        "De-escalation techniques",
        "Emotional regulation coaching",
        "Risk management and safety planning",
        "Family mediation support"
      ]
    },
    { 
      id: 'learning',
      title: "Learning Disabilities", 
      description: "Tailored support for education and life skills development.",
      icon: <GraduationCap size={24} />,
      category: 'youth',
      imageUrl: SERVICE_IMAGES.learning,
      fullDescription: [
        "We believe that a learning disability should not define a young person's potential. Our specialist support workers provide tailored assistance for youth with Autism, ADHD, and other learning differences, focusing on ability rather than disability.",
        "From support with homework and college applications to learning practical life skills like cooking, budgeting, and using public transport, we encourage independence. We work collaboratively with schools and SENCOs to ensure consistent support across all areas of life."
      ],
      features: [
        "SEN-specific support",
        "Life skills training (cooking, budgeting)",
        "Educational assistance",
        "Travel training and independence",
        "Social inclusion activities"
      ]
    },
    { 
      id: 'respite',
      title: "Respite for Families", 
      description: "Giving parents and guardians a much-needed break while ensuring safety.",
      icon: <User size={24} />,
      category: 'youth',
      imageUrl: SERVICE_IMAGES.respite,
      fullDescription: [
        "Caring for a young person with additional needs is rewarding but can be demanding. Our Respite Service offers parents and guardians a chance to recharge, knowing their child is safe, happy, and engaged in meaningful activities.",
        "We can take the young person out for day trips, cinema visits, or park walks, or simply provide care within the home. It's a break for you, but an adventure for them. We ensure that respite time is fun, stimulating, and contributes to their social development."
      ],
      features: [
        "Flexible hourly or weekend support",
        "Community activities and day trips",
        "In-home supervision",
        "Crisis support availability",
        "Sibling support"
      ]
    },
  ];

  const handleServiceClick = (service: ServiceItem) => {
    setSelectedService(service);
    // Slight timeout to allow render then scroll
    setTimeout(() => {
      document.getElementById('service-detail-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const clearSelection = () => {
    setSelectedService(null);
    setTimeout(() => {
      document.getElementById(SectionId.SERVICES)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Helper for rendering a card
  const ServiceCard: React.FC<{ item: ServiceItem }> = ({ item }) => (
    <div 
      onClick={() => handleServiceClick(item)}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-slate-100 cursor-pointer flex flex-col h-full transform hover:-translate-y-2"
    >
      {/* Card Cover Image */}
      <div className="h-56 overflow-hidden relative">
        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10" />
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700"
        />
        {/* Floating Icon */}
        <div className={`absolute top-4 right-4 p-3 rounded-xl shadow-lg z-20 backdrop-blur-md bg-white/90 ${item.category === 'elderly' ? 'text-brand-600' : 'text-warm-600'}`}>
          {item.icon}
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-xl font-serif font-bold mb-3 text-slate-900 group-hover:text-brand-600 transition-colors">{item.title}</h4>
        <p className="text-slate-600 leading-relaxed mb-6 text-sm flex-grow">{item.description}</p>
        
        <div className="flex items-center text-sm font-bold uppercase tracking-wide mt-auto">
          <span className={`mr-2 ${item.category === 'elderly' ? 'text-brand-600' : 'text-warm-600'}`}>View Details</span>
          <ArrowRight size={16} className={`transform group-hover:translate-x-1 transition-transform ${item.category === 'elderly' ? 'text-brand-600' : 'text-warm-600'}`} />
        </div>
      </div>
    </div>
  );

  return (
    <section id={SectionId.SERVICES} className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <AnimatePresence mode="wait">
          {!selectedService ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-brand-600 font-bold tracking-wider text-sm uppercase mb-2 block">Our Expertise</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Compassionate Care Services</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We provide bespoke care packages tailored to the unique needs of every individual. Select a service below to explore how we can help you flourish.
                </p>
              </div>

              {/* Elderly Care Section */}
              <div className="mb-24">
                <div className="flex items-center mb-10">
                   <div className="bg-brand-100 p-2 rounded-lg mr-4">
                     <HeartHandshake className="text-brand-600" size={32} />
                   </div>
                   <div>
                    <h3 className="text-3xl font-serif font-bold text-slate-800">Elderly Care Support</h3>
                    <p className="text-slate-500">Dignified support for your golden years</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {elderlyServices.map((item) => (
                    <ServiceCard key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Youth Care Section */}
              <div>
                <div className="flex items-center mb-10">
                  <div className="bg-warm-100 p-2 rounded-lg mr-4">
                     <Users className="text-warm-600" size={32} />
                   </div>
                   <div>
                    <h3 className="text-3xl font-serif font-bold text-slate-800">Young People Support</h3>
                    <p className="text-slate-500">Guidance and mentorship for a brighter future</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {youthServices.map((item) => (
                    <ServiceCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              id="service-detail-view"
              key="detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100"
            >
              {/* Detail Header / Cover Page */}
              <div className="relative h-[400px] md:h-[500px] w-full">
                <img 
                  src={selectedService.imageUrl} 
                  alt={selectedService.title} 
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent">
                  <div className="absolute top-0 left-0 p-8">
                     <button 
                      onClick={clearSelection}
                      className="group flex items-center bg-white/10 backdrop-blur-md text-white px-5 py-2.5 rounded-full hover:bg-white/20 transition border border-white/20"
                    >
                      <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                      <span className="font-medium">Back to Services</span>
                    </button>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                     <div className="container mx-auto">
                        <div className="flex items-center space-x-3 mb-4">
                          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm ${selectedService.category === 'elderly' ? 'bg-brand-500' : 'bg-warm-500'}`}>
                            {selectedService.category === 'elderly' ? 'Elderly Care' : 'Youth Support'}
                          </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 shadow-sm max-w-4xl">{selectedService.title}</h2>
                        <p className="text-white/90 text-xl max-w-2xl font-light">{selectedService.description}</p>
                     </div>
                  </div>
                </div>
              </div>

              <div className="container mx-auto px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  {/* Main Content */}
                  <div className="lg:col-span-2">
                    <div className="prose prose-lg text-slate-600 max-w-none">
                      <h3 className="text-2xl font-bold text-slate-800 mb-6 font-serif">About This Service</h3>
                      {selectedService.fullDescription.map((paragraph, idx) => (
                        <p key={idx} className="mb-6 leading-relaxed">{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-12 bg-slate-50 rounded-2xl p-8 border border-slate-100">
                       <h3 className="text-2xl font-bold text-slate-800 mb-6 font-serif">What's Included</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                          {selectedService.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start space-x-3">
                              <CheckCircle2 className={`flex-shrink-0 mt-0.5 ${selectedService.category === 'elderly' ? 'text-brand-500' : 'text-warm-500'}`} size={20} />
                              <span className="text-slate-700">{feature}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>

                  {/* Sidebar CTA */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-28">
                      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl relative overflow-hidden">
                        {/* Background Decor */}
                        <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 rounded-bl-full ${selectedService.category === 'elderly' ? 'bg-brand-500' : 'bg-warm-500'}`}></div>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">Need help with this?</h3>
                        <p className="text-slate-600 mb-8">
                          Our team in Luton is ready to discuss your specific requirements and create a tailored plan.
                        </p>
                        <div className="space-y-4">
                          <a 
                            href="tel:07895522362"
                            className={`block w-full text-center py-4 px-6 rounded-xl text-white font-bold shadow-lg transition transform hover:-translate-y-1 ${selectedService.category === 'elderly' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-warm-500 hover:bg-warm-600'}`}
                          >
                            <div className="flex items-center justify-center space-x-2">
                              <Phone size={20} />
                              <span>Call 07895 522 362</span>
                            </div>
                          </a>
                          <button 
                             onClick={() => {
                               clearSelection();
                               setTimeout(() => document.getElementById(SectionId.CONTACT)?.scrollIntoView({behavior: 'smooth'}), 300);
                             }}
                             className="block w-full text-center py-4 px-6 rounded-xl border-2 border-slate-200 text-slate-700 font-bold hover:bg-slate-50 hover:border-slate-300 transition"
                          >
                            Send an Enquiry
                          </button>
                        </div>
                      </div>

                      {/* Quick testimonial or trust signal */}
                      <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-100 text-center">
                         <div className="flex justify-center text-yellow-400 mb-2">
                            {[1,2,3,4,5].map(i => <span key={i}>★</span>)}
                         </div>
                         <p className="text-slate-600 italic text-sm">"Compassionate and professional. Flourish Support truly lives up to its name."</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services;