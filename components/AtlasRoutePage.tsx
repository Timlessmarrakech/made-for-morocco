import React from 'react';
import { ArrowLeft, Calendar, Clock, Users, Send } from 'lucide-react';
import { MoreCollections } from './MoreCollections';
import { SEO } from './SEO';

interface AtlasRoutePageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const AtlasRoutePage: React.FC<AtlasRoutePageProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Bespoke Morocco: Custom Private Tour Planner" 
         description="Plan your custom private tour of Morocco. Whether it's a 3-day desert trip or a 2-week grand tour, our experts design your perfect itinerary." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://travel-exploration.com/images/Northern-Morocco-Adventure-Tour-Travel-Exploration_227x6sgz9sd8.png" 
              alt="Customized Tour" 
              className="w-full h-full object-cover attachment-fixed"
            />
            <div className="absolute inset-0 bg-indigo/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 animate-fade-in">
            <div className="inline-block border border-gold/50 px-6 py-2 bg-indigo/40 backdrop-blur-md mb-6 rounded-full">
               <span className="text-gold font-display tracking-[0.2em] uppercase text-xs md:text-sm">Bespoke Service</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-6 leading-tight">
              Bespoke Morocco: <span className="text-gold italic font-serif">Custom Tour</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "Your Journey, Your Way. Tell us your dreams, and we will weave them into reality."
            </p>
          </div>
      </header>

      {/* Main Content & Manual Form */}
      <main className="max-w-4xl mx-auto px-6 py-16 relative z-20">
         
         {/* Introduction */}
         <div className="text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-display text-indigo mb-6">Designed For You</h2>
             <p className="font-serif text-xl leading-relaxed text-indigo/70 max-w-3xl mx-auto">
                There is no "one size fits all" when it comes to travel. Fill out the form below for a full consultation with our travel specialists who handle the logistics and fine details of your dream odyssey.
             </p>
         </div>

         {/* The Big Form - Centered */}
         <div id="enquiry-form" className="bg-white p-8 md:p-12 shadow-2xl rounded-sm border-t-8 border-gold">
            <div className="text-center mb-10">
               <span className="text-gold font-display tracking-widest text-xs uppercase block mb-3">Consultation Request</span>
               <h2 className="text-3xl md:text-4xl font-display text-indigo">Enquire Now</h2>
               <p className="text-indigo/50 mt-4 text-sm max-w-md mx-auto">Fill out the form below to begin your conversation with our travel specialists. No payment is required at this stage.</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
               
               {/* Section 1: You */}
               <div className="space-y-6">
                  <h4 className="font-display text-indigo text-sm uppercase tracking-widest border-b border-indigo/10 pb-2">01. Your Details</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60">Full Name *</label>
                        <input type="text" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" placeholder="e.g. Jane Doe" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60">Email Address *</label>
                        <input type="email" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" placeholder="e.g. jane@example.com" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60">Phone Number</label>
                        <input type="tel" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" placeholder="+1 ..." />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60">Country of Residence</label>
                        <input type="text" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" />
                     </div>
                  </div>
               </div>

               {/* Section 2: The Trip */}
               <div className="space-y-6">
                  <h4 className="font-display text-indigo text-sm uppercase tracking-widest border-b border-indigo/10 pb-2">02. Trip Details</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60 flex items-center gap-2"><Calendar size={12}/> Preferred Dates</label>
                        <input type="text" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" placeholder="e.g. October 2024" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60 flex items-center gap-2"><Clock size={12}/> Approx Duration (Days)</label>
                        <input type="number" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" placeholder="e.g. 10" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60 flex items-center gap-2"><Users size={12}/> No. of Adults</label>
                        <input type="number" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" defaultValue={2} />
                     </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-indigo/60 flex items-center gap-2"><Users size={12}/> No. of Children</label>
                        <input type="number" className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors" defaultValue={0} />
                     </div>
                  </div>
               </div>

               {/* Section 3: Vision */}
               <div className="space-y-6">
                  <h4 className="font-display text-indigo text-sm uppercase tracking-widest border-b border-indigo/10 pb-2">03. Your Vision</h4>
                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-indigo/60">Tell us about your dream trip</label>
                     <textarea className="w-full bg-cream/50 border border-indigo/10 p-4 text-indigo focus:outline-none focus:border-gold transition-colors h-40 placeholder:text-indigo/30" placeholder="Where would you like to go? What kind of experiences are you looking for? (e.g. Culture, Adventure, Relaxation, Food)"></textarea>
                  </div>
               </div>

               <button className="w-full bg-indigo text-gold font-display tracking-[0.2em] py-5 hover:bg-gold hover:text-indigo transition-all duration-300 flex items-center justify-center gap-3 shadow-lg text-sm">
                  SUBMIT ENQUIRY <Send size={16} />
               </button>
               
               <p className="text-center text-xs text-indigo/30 font-serif italic">
                  By submitting this form, you agree to our privacy policy. We will reply within 24 hours.
               </p>
            </form>
         </div>

      </main>

      {/* Suggested Tours */}
      <MoreCollections current="atlas-route" onNavigate={onNavigate} />
    </div>
  );
};