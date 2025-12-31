import React from 'react';
import { ArrowLeft, Clock, MapPin, Calendar, Star, CheckCircle, Car, Phone, Users, Send, Utensils, Info } from 'lucide-react';
import { MoreCollections } from './MoreCollections';
import { SEO } from './SEO';

interface ImperialGrandeurPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const ImperialGrandeurPage: React.FC<ImperialGrandeurPageProps> = ({ onBack, onNavigate }) => {
  
  const scrollToBooking = () => {
    const element = document.getElementById('booking-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Imperial Grandeur: 8-Day Morocco Heritage Tour" 
         description="Book an 8-day luxury tour of Morocco's Imperial Cities. Visit Marrakech, Fes, Meknes, and Rabat with private guides and heritage accommodation." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[80vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop" 
              alt="Imperial Grandeur" 
              className="w-full h-full object-cover attachment-fixed"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 animate-fade-in">
            <div className="inline-block border border-gold/50 px-6 py-2 bg-indigo/40 backdrop-blur-md mb-6 rounded-full">
               <span className="text-gold font-display tracking-[0.2em] uppercase text-xs md:text-sm">Signature Collection</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-6 leading-tight">
              Imperial Grandeur: <span className="text-gold italic font-serif">Heritage Tour</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "An 8-day private odyssey through the Imperial Cities: Fes, Marrakech, Meknes & Rabat."
            </p>
          </div>
      </header>

      {/* At A Glance Stats */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 mb-16">
         <div className="bg-white p-6 md:p-8 shadow-2xl rounded-sm grid grid-cols-2 md:grid-cols-4 gap-6 border-b-4 border-gold">
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <Clock className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">8 Days</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Duration</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <MapPin className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Imperial Cities</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Route</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <Car className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Private Van</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Transport</span>
            </div>
             <div className="flex flex-col items-center justify-center text-center">
               <Star className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Hand Picked</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Accommodation</span>
            </div>
         </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 pb-24 relative z-20">
         <div className="grid lg:grid-cols-3 gap-16">
            
            {/* LEFT COLUMN: Content */}
            <div className="lg:col-span-2 space-y-12">
               
               {/* Overview */}
               <div className="prose prose-lg text-indigo/80">
                  <h2 className="text-3xl md:text-4xl font-display text-indigo mb-6">The Journey</h2>
                  <p className="font-serif text-xl leading-relaxed text-indigo/70 mb-8 border-l-4 border-gold pl-6">
                     Visit all of the Imperial Cities of Morocco in this 8-Day trip. Includes the busy city of Casablanca, capital city Rabat, Meknes, the Roman Ruins of Volubilis, beautiful Moulay Idriss, Fes and Marrakech.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="overflow-hidden rounded-sm shadow-md h-64">
                         <img 
                           src="https://opendoorsmorocco.com/wp-content/uploads/2025/04/Morocco-AYP_Madersa-Marrakech-5.jpg" 
                           alt="Moroccan Architecture" 
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                         />
                      </div>
                      <div className="overflow-hidden rounded-sm shadow-md h-64">
                         <img 
                           src="https://traces-berberes.com/wp-content/uploads/2024/01/city-tour-rabat-morocco.jpg" 
                           alt="Rabat City Tour" 
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                         />
                      </div>
                  </div>
               </div>

               {/* Highlights Grid */}
               <div>
                  <h3 className="text-2xl font-display text-indigo mb-6 flex items-center gap-3">
                    <Star className="text-gold" /> Highlights
                  </h3>
                  <div className="bg-white p-8 shadow-sm border border-indigo/5 rounded-sm mb-8">
                     <ul className="grid gap-4">
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Tour of <strong>Hassan II Mosque</strong> - Casablanca</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">The uncompleted majesty of <strong>Hassan Tower</strong> - Rabat</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Ancient mosaics at the <strong>Roman Ruins</strong> - Volubilis</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">The colorful tanneries in <strong>UNESCO preserved Fes</strong></span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">The famous <strong>Majorelle Gardens</strong> - Marrakech</span>
                        </li>
                     </ul>
                  </div>

                  <button 
                     onClick={scrollToBooking}
                     className="bg-indigo text-cream px-8 py-3 font-display tracking-widest hover:bg-gold transition-colors shadow-lg uppercase text-sm"
                  >
                     Book This Tour
                  </button>
               </div>

               {/* Inclusions */}
               <div>
                  <h3 className="text-2xl font-display text-indigo mb-6 flex items-center gap-3">
                    <CheckCircle className="text-gold" /> Inclusions
                  </h3>
                  <div className="bg-indigo/5 p-8 rounded-sm border-l-4 border-gold">
                     <div className="grid md:grid-cols-2 gap-y-4 gap-x-8">
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Car size={18} className="text-indigo/40" />
                           <span>Transport in an air conditioned vehicle</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <Users size={18} className="text-indigo/40" />
                           <span>English speaking driver</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Car size={18} className="text-indigo/40" />
                           <span>Airport pick up and drop off</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Users size={18} className="text-indigo/40" />
                           <span>Local knowledgeable guides for day tours</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <Info size={18} className="text-indigo/40" />
                           <span>All admission fees to monuments</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Star size={18} className="text-indigo/40" />
                           <span>Hand picked accommodation to suit your budget</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Utensils size={18} className="text-indigo/40" />
                           <span>Breakfasts and dinners</span>
                        </div>
                     </div>
                  </div>
               </div>

                {/* Suitability */}
               <div className="bg-white p-6 border border-gold/20 shadow-lg text-center">
                  <p className="font-serif italic text-lg text-indigo">
                     <span className="font-display text-xs tracking-widest uppercase text-gold block mb-2">Suitable For</span>
                     "Those that seek adventure and knowledge of a new culture."
                  </p>
               </div>

            </div>

            {/* RIGHT COLUMN: Sticky Sidebar */}
            <div className="lg:col-span-1">
               <div className="sticky top-28 space-y-8">
                  
                  {/* Proposal Card */}
                  <div id="booking-form" className="bg-indigo text-cream p-8 shadow-2xl rounded-sm border-t-4 border-gold relative overflow-hidden">
                     <div className="relative z-10">
                        <span className="text-gold font-display tracking-widest text-xs uppercase mb-4 block">Bespoke Proposal</span>
                        <h3 className="text-2xl font-serif mb-6">Book This Tour</h3>
                        
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                           <div className="space-y-1">
                              <label className="text-[10px] uppercase tracking-widest text-gold/60">Full Name</label>
                              <input type="text" className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold placeholder:text-white/20 transition-colors" />
                           </div>
                           
                           <div className="space-y-1">
                              <label className="text-[10px] uppercase tracking-widest text-gold/60">Email Address</label>
                              <input type="email" className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold placeholder:text-white/20 transition-colors" />
                           </div>

                           <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                 <label className="text-[10px] uppercase tracking-widest text-gold/60 flex items-center gap-1"><Phone size={10}/> Phone</label>
                                 <input type="tel" className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold placeholder:text-white/20 transition-colors" />
                              </div>
                              <div className="space-y-1">
                                 <label className="text-[10px] uppercase tracking-widest text-gold/60 flex items-center gap-1"><Users size={10}/> Travelers</label>
                                 <input type="number" min="1" className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold placeholder:text-white/20 transition-colors" />
                              </div>
                           </div>

                           <div className="space-y-1">
                              <label className="text-[10px] uppercase tracking-widest text-gold/60 flex items-center gap-1"><Calendar size={10}/> Travel Date</label>
                              <input type="date" className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold text-white/70 transition-colors" />
                           </div>

                           <div className="space-y-1">
                              <label className="text-[10px] uppercase tracking-widest text-gold/60">Customization Requests</label>
                              <textarea className="w-full bg-white/10 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold placeholder:text-white/20 transition-colors h-20"></textarea>
                           </div>

                           <button className="w-full bg-gold text-indigo font-display tracking-widest py-4 hover:bg-white hover:text-indigo transition-all duration-300 flex items-center justify-center gap-2 shadow-lg mt-2">
                              REQUEST BOOKING <Send size={14} />
                           </button>
                        </form>
                        <div className="mt-4 text-center">
                           <span className="text-[10px] uppercase tracking-widest opacity-40">Zero commitment required</span>
                        </div>
                     </div>
                  </div>

               </div>
            </div>

         </div>
      </main>

      {/* Suggested Tours */}
      <MoreCollections current="imperial-grandeur" onNavigate={onNavigate} />
    </div>
  );
};