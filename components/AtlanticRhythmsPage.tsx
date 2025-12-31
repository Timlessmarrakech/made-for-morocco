import React from 'react';
import { ArrowLeft, Clock, MapPin, Calendar, Star, CheckCircle, Car, Phone, Users, Send, Utensils, ShoppingBag, Coffee, Camera } from 'lucide-react';
import { MoreCollections } from './MoreCollections';
import { SEO } from './SEO';

interface AtlanticRhythmsPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const AtlanticRhythmsPage: React.FC<AtlanticRhythmsPageProps> = ({ onBack, onNavigate }) => {
  
  const scrollToBooking = () => {
    const element = document.getElementById('booking-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Taste & Treasures: 14-Day Morocco Food & Art Tour" 
         description="A 14-day culinary and artisan tour of Morocco. Experience the Blue City of Chefchaouen, Fes street food, Sahara luxury camping, and Marrakech." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[80vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://madeformorocco.com/img/moroccan-gastronomy.png" 
              alt="Taste and Treasures" 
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
              Taste & <span className="text-gold italic font-serif">Treasures</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "A 14-day immersion into the culinary soul and artistic heritage of the Kingdom."
            </p>
          </div>
      </header>

      {/* At A Glance Stats */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 mb-16">
         <div className="bg-white p-6 md:p-8 shadow-2xl rounded-sm grid grid-cols-2 md:grid-cols-4 gap-6 border-b-4 border-gold">
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <Clock className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">14 Days</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Duration</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <MapPin className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Grand Tour</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Route</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center border-r border-indigo/10 last:border-0">
               <Utensils className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Culinary</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Focus</span>
            </div>
             <div className="flex flex-col items-center justify-center text-center">
               <ShoppingBag className="text-gold mb-2" size={24} />
               <span className="font-display text-indigo text-lg">Artisan</span>
               <span className="text-xs text-indigo/50 uppercase tracking-widest">Focus</span>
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
                     This 14-day odyssey is designed for those who travel with their palate and their heart. From the Mediterranean influence in the north to the spice-laden caravans of the south, we explore the Kingdom through its flavors and its crafts.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="overflow-hidden rounded-sm shadow-md h-64 bg-indigo/10">
                         <img 
                           src="https://madeformorocco.com/img/exclusive-moroccan-cooking-class.png" 
                           alt="Moroccan Spices" 
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                         />
                      </div>
                      <div className="overflow-hidden rounded-sm shadow-md h-64 bg-indigo/10">
                         <img 
                           src="https://madeformorocco.com/img/atlas-berber-feast.png" 
                           alt="Riad Interior" 
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                         />
                      </div>
                  </div>
               </div>

               {/* Highlights Grid */}
               <div>
                  <h3 className="text-2xl font-display text-indigo mb-6 flex items-center gap-3">
                    <Star className="text-gold" /> Culinary & Artistic Highlights
                  </h3>
                  <div className="bg-white p-8 shadow-sm border border-indigo/5 rounded-sm mb-8">
                     <ul className="grid gap-4">
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Dining at the legendary <strong>Rick's Café</strong> in Casablanca</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Wandering the <strong>Blue Streets of Chefchaouen</strong></span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80"><strong>Street Food Tasting Tour</strong> in the ancient Medina of Fes</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Luxury Camping and <strong>Nomad Tea Ceremony</strong> in Merzouga</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <span className="w-2 h-2 mt-2 bg-gold rounded-full flex-shrink-0"></span>
                           <span className="text-indigo/80">Private <strong>Cooking Class</strong> with a Dada (Chef) in Marrakech</span>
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
                           <span>Private Luxury Transport</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <Users size={18} className="text-indigo/40" />
                           <span>English Speaking Driver</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Coffee size={18} className="text-indigo/40" />
                           <span>All Breakfasts Included</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Users size={18} className="text-indigo/40" />
                           <span>Local Guides in Fes & Marrakech</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <Utensils size={18} className="text-indigo/40" />
                           <span>5 Special Dinners Included</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <Camera size={18} className="text-indigo/40" />
                           <span>Cooking Classes & Food Tours</span>
                        </div>
                        <div className="flex items-center gap-3 text-indigo/80">
                           <Star size={18} className="text-indigo/40" />
                           <span>Boutique Riad Accommodation</span>
                        </div>
                         <div className="flex items-center gap-3 text-indigo/80">
                           <ShoppingBag size={18} className="text-indigo/40" />
                           <span>Artisan Workshop Visits</span>
                        </div>
                     </div>
                  </div>
               </div>

            </div>

            {/* RIGHT COLUMN: Sticky Sidebar */}
            <div className="lg:col-span-1">
               <div className="sticky top-28 space-y-8">
                  
                  {/* Proposal Card */}
                  <div id="booking-form" className="bg-indigo text-cream p-8 shadow-2xl rounded-sm border-t-4 border-gold relative overflow-hidden">
                     <div className="relative z-10">
                        <span className="text-gold font-display tracking-widest text-xs uppercase mb-4 block">Bespoke Proposal</span>
                        <h3 className="text-2xl font-serif mb-6">Inquire Now</h3>
                        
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
                              <label className="text-[10px] uppercase tracking-widest text-gold/60">Dietary / Interests</label>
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
                  
                  {/* Why Culinary? */}
                  <div className="bg-white p-8 shadow-lg border border-indigo/5">
                     <h4 className="font-display text-indigo text-lg mb-4">Why Culinary Arts?</h4>
                     <ul className="space-y-4">
                        <li className="flex gap-3">
                           <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-gold"><Utensils size={14}/></div>
                           <div>
                              <h5 className="font-bold text-xs text-indigo uppercase tracking-wide">Authentic Flavor</h5>
                              <p className="text-xs text-indigo/60">Taste the real Morocco, not just tourist menus.</p>
                           </div>
                        </li>
                        <li className="flex gap-3">
                           <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-gold"><ShoppingBag size={14}/></div>
                           <div>
                              <h5 className="font-bold text-xs text-indigo uppercase tracking-wide">Master Artisans</h5>
                              <p className="text-xs text-indigo/60">Meet the makers behind the crafts.</p>
                           </div>
                        </li>
                     </ul>
                  </div>

               </div>
            </div>

         </div>
      </main>

      {/* Suggested Tours */}
      <MoreCollections current="atlantic-rhythms" onNavigate={onNavigate} />
    </div>
  );
};