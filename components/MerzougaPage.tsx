import React from 'react';
import { ArrowLeft, MapPin, Calendar, Camera, Tent, Utensils, Info, Sun, Star, Car, Compass, Wind } from 'lucide-react';
import { SEO } from './SEO';

interface MerzougaPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export const MerzougaPage: React.FC<MerzougaPageProps> = ({ onBack, onNavigate }) => {
  const handleStartPlanning = () => {
    if (onNavigate) {
      onNavigate('atlas-route');
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Sahara Desert Travel Guide | Made For Morocco" 
         description="Luxury travel guide for Merzouga and the Sahara. Glamping tips, best time to visit, and private desert excursions." 
      />
      
      {/* Hero */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1535191198992-fe460a2d0af1?q=80&w=1631&auto=format&fit=crop" 
              alt="Sahara Desert" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
            <span className="text-gold font-display tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">The Golden Sea</span>
            <h1 className="text-6xl md:text-8xl font-display text-cream drop-shadow-2xl mb-4 animate-fade-in-up">Merzouga</h1>
            <p className="font-serif text-xl md:text-2xl text-cream/90 italic animate-fade-in-up delay-100">"Silence, stars, and infinite horizons."</p>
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
                        The Sahara is not just a destination; it is a feeling. Merzouga is the gateway to the Erg Chebbi dunes, towering waves of orange sand that shift with the wind. Our journeys here focus on absolute disconnection from the modern world and reconnection with nature. You will sleep in luxury tented camps where the only sound is the crackle of the fire, and the sky is so clear you can touch the Milky Way.
                    </p>
                </section>

                {/* Visual Gallery */}
                <section>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 h-96">
                        {/* Large Image */}
                        <div className="col-span-2 md:col-span-2 row-span-2 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://www.marrakech-desert-trips.com/wp-content/uploads/2023/10/Sunset-camel-trek-in-Merzouga-1024x683.jpg" 
                              alt="Camel Trek" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        {/* Small Top */}
                        <div className="col-span-1 md:col-span-2 row-span-1 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/44/cd/b4/merzouga-desert-camp.jpg?w=800&h=500&s=1" 
                              alt="Luxury Tent" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Left */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://www.visitmorocco.com/sites/default/files/styles/thumbnail_events_slider/public/thumbnails/image/bivouac.jpg?itok=vh_aHfcD" 
                              alt="Desert Camp" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Right */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/69/b8/b3/big-welcome-on-desrt.jpg?w=900&h=500&s=1" 
                              alt="Desert Hospitality" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-indigo/40 mt-2 italic text-right font-serif">Scenes from the Sahara: Dunes, Camps, and Night Skies.</p>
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
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-gold"/> Oct - April</h3>
                              <p className="text-sm text-indigo/70">The ideal season. Days are warm and sunny (20-25°C), but nights can be very crisp and cold. Perfect for campfires.</p>
                          </div>
                          <div>
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-terracotta"/> May - Sept</h3>
                              <p className="text-sm text-indigo/70">The desert heats up significantly. Early mornings and late evenings are beautiful, but mid-day is for resting in AC.</p>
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
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Car size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">4x4 Private Access</span></div>
                            <p className="text-sm text-indigo/70">Our luxury Toyota Land Cruisers are essential for navigating the dunes comfortably. We take you off-road to places buses cannot reach.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Tent size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Glamping</span></div>
                            <p className="text-sm text-indigo/70">Forget sleeping bags. Our private tents feature king-sized beds, electricity, and private en-suite bathrooms with hot showers.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Wind size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Packing Layers</span></div>
                            <p className="text-sm text-indigo/70">Temperatures swing dramatically. Pack light layers for the day and a warm jacket for star-gazing at night.</p>
                        </div>
                         <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Compass size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Digital Detox</span></div>
                            <p className="text-sm text-indigo/70">Wifi is available in the camp main tent, but we encourage guests to disconnect. The best connection here is with the universe.</p>
                        </div>
                    </div>
                </section>

                {/* Curated Experiences */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Desert Magic</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://www.marrakech-desert-trips.com/wp-content/uploads/2023/10/Sunset-camel-trek-in-Merzouga-1024x683.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Sunset" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Sunset Camel Trek</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Mount your camel as the sun begins to dip. Your private cameleer will guide you to the top of a high dune to watch the sand turn from gold to deep red.</p>
                            </div>
                        </div>
                        
                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/560118071.jpg?k=10087fd0f898aca83be61a4b5e0ff3ba5d8df941e6866fe8e293cbe81818122b&o=" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Music" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Gnawa Music by the Fire</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">After a gourmet dinner, gather around the campfire. Local musicians play the hypnotic rhythms of Gnawa music under a blanket of stars.</p>
                            </div>
                        </div>

                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://cdn.prod.website-files.com/5d6d8f89b695c7eeede0e3a3/5dcc9e71cf5310d9f1bf09f7_39628529_2178736632405923_51521255156744192_n.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Nomad Tea" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Tea with Nomads</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Venture deep into the desert by 4x4 to visit a Nomad family living in traditional dark tents. Share mint tea and learn about their resilient way of life.</p>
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
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Madfouna</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">"Berber Pizza". Stuffed bread with meat, spices, and onions baked in sand ovens.</p>
                        </li>
                        <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Desert Dates</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">The region of Tafilalet produces the finest dates in Morocco (Majhoul).</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Campfire Tagine</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Slow-cooked chicken with lemon and olives, tasted best outdoors.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Sweet Mint Tea</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Served 3 times to represent life, love, and death. Always with foam.</p>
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
                        <h3 className="font-display tracking-widest text-sm text-gold mb-6 border-b border-gold/20 pb-2">DESERT GUIDE</h3>
                        <div className="space-y-5 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Vibe</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Mystical & Quiet</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Stay</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Luxury Camp</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Days Needed</span>
                                <span className="uppercase tracking-widest text-xs font-bold">2 Nights</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Access</span>
                                <span className="uppercase tracking-widest text-xs font-bold">4x4 Only</span>
                            </div>
                        </div>
                    </div>

                    {/* Geography */}
                    <div className="bg-white p-6 border border-indigo/5 shadow-lg">
                         <h3 className="font-display tracking-widest text-sm text-indigo mb-4 border-b border-indigo/10 pb-2">AREAS</h3>
                         <div className="space-y-4">
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Erg Chebbi</h4>
                                 <p className="text-xs text-indigo/60">The great dunes. Where the luxury camps are located.</p>
                             </div>
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Khamlia</h4>
                                 <p className="text-xs text-indigo/60">The village of Gnawa musicians, just outside the dunes.</p>
                             </div>
                              <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Rissani</h4>
                                 <p className="text-xs text-indigo/60">The closest market town, famous for its donkey souk.</p>
                             </div>
                         </div>
                    </div>

                    {/* Booking CTA */}
                     <div className="bg-white p-8 border-t-4 border-gold shadow-lg relative">
                        <h3 className="font-display text-2xl text-indigo mb-2">Visit The Sahara</h3>
                        <p className="text-sm text-indigo/70 mb-6 italic">"Let us take you to the edge of the world."</p>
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