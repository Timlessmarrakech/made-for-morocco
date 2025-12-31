import React from 'react';
import { ArrowLeft, MapPin, Calendar, Camera, Wallet, Utensils, Info, Sun, Star, Mountain, Palette } from 'lucide-react';
import { SEO } from './SEO';

interface ChefchaouenPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export const ChefchaouenPage: React.FC<ChefchaouenPageProps> = ({ onBack, onNavigate }) => {
  const handleStartPlanning = () => {
    if (onNavigate) {
      onNavigate('atlas-route');
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Chefchaouen Travel Guide | Made For Morocco" 
         description="Luxury travel guide for the Blue City. Photography spots, boutique hotels, and hiking in the Rif Mountains." 
      />
      
      {/* Hero */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://plus.unsplash.com/premium_photo-1697729733847-0ed51661e005?q=80&w=870&auto=format&fit=crop" 
              alt="Chefchaouen" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
            <span className="text-gold font-display tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">The Blue Pearl</span>
            <h1 className="text-6xl md:text-8xl font-display text-cream drop-shadow-2xl mb-4 animate-fade-in-up">Chefchaouen</h1>
            <p className="font-serif text-xl md:text-2xl text-cream/90 italic animate-fade-in-up delay-100">"A mountain sanctuary painted in dreams."</p>
          </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
            
            {/* Left Column: Detailed Info */}
            <div className="lg:col-span-2 space-y-16">
                
                {/* Intro */}
                <section>
                    <h2 className="text-3xl font-display text-indigo mb-6">The Experience</h2>
                    <p className="text-indigo/80 text-lg leading-relaxed font-serif border-l-4 border-gold pl-6">
                        Nestled in the Rif Mountains, Chefchaouen is a visual calm for the soul. Unlike the frenetic energy of Marrakech or Fes, the Blue City invites a slower pace. The air is crisp and mountain-fresh. Here, the luxury lies in the leisurely wander through blue-washed alleys, finding hidden weaving cooperatives, and watching the sunset paint the town in violet hues from the Spanish Mosque.
                    </p>
                </section>

                {/* Visual Gallery */}
                <section>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 h-96">
                        {/* Large Image */}
                        <div className="col-span-2 md:col-span-2 row-span-2 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP7L2hrAlMFiOccA-8yfLeYm25jDNK6erITw&s" 
                              alt="Blue Street" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        {/* Small Top */}
                        <div className="col-span-1 md:col-span-2 row-span-1 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf25Rcj6Q176egc6u4HxymyMUZqYmTSzqGOg&s" 
                              alt="Blue Doors" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Left */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://travelplansmarrakech.com/wp-content/uploads/2024/03/2.jpg" 
                              alt="Chefchaouen Architecture" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Right */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://www.marrakech-desert-trips.com/wp-content/uploads/2023/07/Morocco-Sahara-desert-tour-from-Marrakech-to-Chefchaouen-via-Fez-900x500.jpg" 
                              alt="Blue City Landscape" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-indigo/40 mt-2 italic text-right font-serif">Scenes from Chefchaouen: Alleys, Mountains, and Details.</p>
                </section>

                {/* Best Time to Travel */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Calendar className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">When to Travel</h2>
                    </div>
                    <div className="bg-white p-8 shadow-sm border border-indigo/5 rounded-sm space-y-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full -mr-16 -mt-16"></div>
                        
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-gold"/> Spring (Apr - June)</h3>
                              <p className="text-sm text-indigo/70">The mountains are lush green and wildflowers are blooming. Perfect for hiking the surrounding trails.</p>
                          </div>
                          <div>
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-terracotta"/> Summer (July - Aug)</h3>
                              <p className="text-sm text-indigo/70">While the rest of Morocco boils, the altitude makes Chefchaouen pleasantly warm. It is busy, but delightful in the evenings.</p>
                          </div>
                        </div>
                    </div>
                </section>

                {/* Guest Essentials */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Info className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Guest Essentials</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Mountain size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Hilltop Terrain</span></div>
                            <p className="text-sm text-indigo/70">The entire medina is built on a mountain slope. Stairs are everywhere. We arrange porters for your luggage, but comfortable walking shoes are non-negotiable.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Camera size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Early Rising</span></div>
                            <p className="text-sm text-indigo/70">To capture the empty blue streets without crowds of tourists, you must be up at sunrise. It is the most magical time of day here.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Wallet size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Cash is King</span></div>
                            <p className="text-sm text-indigo/70">Many artisan shops and smaller restaurants do not accept cards. ATMs inside the medina often run out of money, so bring cash.</p>
                        </div>
                         <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Palette size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Respect Locals</span></div>
                            <p className="text-sm text-indigo/70">The locals are friendly but private. Always ask permission before photographing people or the interiors of their homes.</p>
                        </div>
                    </div>
                </section>

                {/* Curated Experiences */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Mountain Moments</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://i0.wp.com/www.findawayphotography.com/wp-content/uploads/2016/07/sunset-above-chefchaouen-morocco-from-spanish-mosque.jpg?ssl=1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Spanish Mosque" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Sunset Hike</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">A gentle 20-minute hike up to the abandoned Spanish Mosque offers the most iconic panoramic view of the blue city nestled in the valley.</p>
                            </div>
                        </div>
                        
                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://res.cloudinary.com/enchanting/image/upload/v1/artemis-mdm/495ffcad-9e12-4908-b8de-7360b01f8861.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Waterfalls" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Akchour Waterfalls</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">A private day trip to the stunning God's Bridge and Akchour Waterfalls. Swim in crystal clear mountain pools and enjoy a tagine by the river.</p>
                            </div>
                        </div>

                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://www.marrakech-desert-trips.com/wp-content/uploads/2023/12/Crafts-market-Chefchaouen-1024x683.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Weaving" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Artisan Weaving</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Visit a local cooperative to see the traditional loom weaving of the region's distinctive wool blankets and jellabas.</p>
                            </div>
                        </div>
                    </div>
                </section>

                 {/* Gastronomy */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Utensils className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Culinary Notes</h2>
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Jben (Goat Cheese)</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Fresh, creamy mountain cheese often served with breakfast or figs.</p>
                        </li>
                        <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Bissara</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">A hearty fava bean soup topped with olive oil and cumin, a northern staple.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Fresh Figs</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">In late summer, the region produces some of the sweetest figs in the world.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Mountain Honey</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Dark, rich honey harvested from the wildflowers of the Rif.</p>
                        </li>
                    </ul>
                </section>

            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-1">
                <div className="sticky top-28 space-y-8">
                    
                    {/* Quick Stats */}
                    <div className="bg-indigo text-cream p-8 rounded-sm shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-bl-full -mr-4 -mt-4"></div>
                        <h3 className="font-display tracking-widest text-sm text-gold mb-6 border-b border-gold/20 pb-2">CITY GUIDE</h3>
                        <div className="space-y-5 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Vibe</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Relaxed & Photogenic</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Stay</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Boutique Riad</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Days Needed</span>
                                <span className="uppercase tracking-widest text-xs font-bold">1 - 2 Days</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Access</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Car from Tangier</span>
                            </div>
                        </div>
                    </div>

                    {/* Areas */}
                    <div className="bg-white p-6 border border-indigo/5 shadow-lg">
                         <h3 className="font-display tracking-widest text-sm text-indigo mb-4 border-b border-indigo/10 pb-2">AREAS</h3>
                         <div className="space-y-4">
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">The Medina</h4>
                                 <p className="text-xs text-indigo/60">The blue heart. Where all the photos are taken.</p>
                             </div>
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Ras El Ma</h4>
                                 <p className="text-xs text-indigo/60">The waterfall point at the edge of the medina.</p>
                             </div>
                              <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Bouzafer</h4>
                                 <p className="text-xs text-indigo/60">The hill of the Spanish Mosque, for views.</p>
                             </div>
                         </div>
                    </div>

                    {/* Booking CTA */}
                     <div className="bg-white p-8 border-t-4 border-gold shadow-lg relative">
                        <h3 className="font-display text-2xl text-indigo mb-2">Visit Chefchaouen</h3>
                        <p className="text-sm text-indigo/70 mb-6 italic">"Let us take you to the Blue Pearl."</p>
                        <button 
                            onClick={handleStartPlanning}
                            className="w-full py-4 bg-indigo text-gold font-display text-xs tracking-[0.2em] hover:bg-gold hover:text-indigo transition-all duration-300 shadow-md uppercase"
                        >
                            Start Planning
                        </button>
                    </div>

                </div>
            </div>

        </div>
      </main>
    </div>
  );
};