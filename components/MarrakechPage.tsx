import React from 'react';
import { ArrowLeft, MapPin, Calendar, Camera, Wallet, Utensils, Info, Sun, Star, Car } from 'lucide-react';
import { SEO } from './SEO';

interface MarrakechPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export const MarrakechPage: React.FC<MarrakechPageProps> = ({ onBack, onNavigate }) => {
  const handleStartPlanning = () => {
    if (onNavigate) {
      onNavigate('atlas-route');
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Marrakech Travel Guide | Made For Morocco" 
         description="Essential luxury travel guide for Marrakech. Best time to visit, exclusive experiences, and bespoke tour planning." 
      />
      
      {/* Hero */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://madeformorocco.com/tours_images/home_tour_cards/koutoubia-mosque-minaret-located-at-medina-quarter-of-marrakesh-morocco-balate-dorin.jpg" 
              alt="Marrakech Landscape" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
            <span className="text-gold font-display tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">The Imperial City</span>
            <h1 className="text-6xl md:text-8xl font-display text-cream drop-shadow-2xl mb-4 animate-fade-in-up">Marrakech</h1>
            <p className="font-serif text-xl md:text-2xl text-cream/90 italic animate-fade-in-up delay-100">"Where ancient history meets modern luxury."</p>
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
                        Marrakech is a sensory masterpiece. For our guests, it is a curated journey through time. From the moment you step into the ancient walled Medina, you are transported. We ensure your experience is seamless—navigating the labyrinthine souks with expert guides, unlocking doors to private palaces, and enjoying the finest tables in the city. It is a place of contrasts: chaotic yet serene, ancient yet chic.
                    </p>
                </section>

                {/* Visual Gallery */}
                <section>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 h-96">
                        {/* Large Image */}
                        <div className="col-span-2 md:col-span-2 row-span-2 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://madeformorocco.com/tours_images/home_tour_cards/74.png" 
                              alt="Marrakech Architecture" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        {/* Small Top */}
                        <div className="col-span-1 md:col-span-2 row-span-1 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://madeformorocco.com/tours_images/home_tour_cards/Souk-zrabia-Marrakech.jpg" 
                              alt="Souk Rugs" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Left */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://madeformorocco.com/tours_images/home_tour_cards/9JVxSePAHAAf7SruQMH1.jpg" 
                              alt="Marrakech Details" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Right */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://madeformorocco.com/tours_images/home_tour_cards/koutoubia-mosque-minaret-located-at-medina-quarter-of-marrakesh-morocco-balate-dorin.jpg" 
                              alt="Koutoubia Minaret" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-indigo/40 mt-2 italic text-right font-serif">Scenes from the Red City: Architecture, Souks, and Gardens.</p>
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
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-gold"/> Spring (Mar - May)</h3>
                              <p className="text-sm text-indigo/70">The city is in full bloom. Perfect for rooftop dining and exploring the gardens. Days are warm, nights are pleasant.</p>
                          </div>
                          <div>
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-terracotta"/> Autumn (Sep - Nov)</h3>
                              <p className="text-sm text-indigo/70">The golden season. The scorching summer heat fades, leaving crisp air and beautiful light for photography.</p>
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
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Star size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">VIP Access</span></div>
                            <p className="text-sm text-indigo/70">We secure skip-the-line tickets for the YSL Museum and Majorelle Garden, ensuring your time is spent admiring art, not waiting in queues.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Car size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Private Chauffeur</span></div>
                            <p className="text-sm text-indigo/70">Forget taxis. Your private driver is at your disposal for city exploration, dinner transfers, and day trips, offering air-conditioned comfort.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Camera size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Photography</span></div>
                            <p className="text-sm text-indigo/70">Our guides know the hidden angles. They will help you capture the magic respectfully, negotiating with performers in the square for you.</p>
                        </div>
                         <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Wallet size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Shopping Etiquette</span></div>
                            <p className="text-sm text-indigo/70">Your guide assists with negotiation in the Souks to ensure you get authentic quality at fair prices, free from hassle.</p>
                        </div>
                    </div>
                </section>

                {/* Curated Experiences */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Curated Experiences</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://madeformorocco.com/tours_images/home_tour_cards/BD092F55-26B1-4959-9D34-1E3BD5FA3B62 (1).jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Medina" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Secrets of the Medina</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">A private walking tour through the oldest parts of the city. Discover hidden caravanserais, taste local bread from a community oven, and visit the stunning Ben Youssef Madrasa without the crowds.</p>
                            </div>
                        </div>
                        
                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://madeformorocco.com/tours_images/home_tour_cards/4058EB8B-1006-4585-B36F-8651A6F2D5A7-3.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Gardens" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Gardens & Design</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Marrakech has inspired designers for decades. We take you on a tour of the city's most beautiful gardens, including the Majorelle and the Secret Garden, followed by a private viewing at a top design gallery.</p>
                            </div>
                        </div>

                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://madeformorocco.com/tours_images/home_tour_cards/ab.jpg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Agafay" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Sunset in Agafay</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Just 45 minutes from the city lies the stone desert of Agafay. Enjoy a private camel ride at sunset followed by a candlelit dinner under the stars in a luxury camp.</p>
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
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Tangia</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Slow-cooked lamb in a clay pot, the bachelor's dish of Marrakech.</p>
                        </li>
                        <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Fine Dining</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">World-class restaurants in the Hivernage district and hidden Riad gems.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Roof Top Tea</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Watching the sunset over the Koutoubia with sweet mint tea.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Fresh Juice</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Squeezed pomegranate or orange juice in the square.</p>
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
                                <span className="uppercase tracking-widest text-xs font-bold">Intense & Magical</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Stay</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Private Riad</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Days Needed</span>
                                <span className="uppercase tracking-widest text-xs font-bold">3 - 4 Days</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Airport</span>
                                <span className="uppercase tracking-widest text-xs font-bold">RAK (Menara)</span>
                            </div>
                        </div>
                    </div>

                    {/* Neighborhoods */}
                    <div className="bg-white p-6 border border-indigo/5 shadow-lg">
                         <h3 className="font-display tracking-widest text-sm text-indigo mb-4 border-b border-indigo/10 pb-2">DISTRICTS</h3>
                         <div className="space-y-4">
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">The Medina</h4>
                                 <p className="text-xs text-indigo/60">The historic heart. Best for authentic Riad stays, shopping, and history.</p>
                             </div>
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Gueliz</h4>
                                 <p className="text-xs text-indigo/60">The new city. Best for art galleries, chic cafes, and modern shopping.</p>
                             </div>
                              <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Palmeraie</h4>
                                 <p className="text-xs text-indigo/60">The palm oasis. Best for luxury resorts and expansive villas.</p>
                             </div>
                         </div>
                    </div>

                    {/* Booking CTA */}
                     <div className="bg-white p-8 border-t-4 border-gold shadow-lg relative">
                        <h3 className="font-display text-2xl text-indigo mb-2">Visit Marrakech</h3>
                        <p className="text-sm text-indigo/70 mb-6 italic">"Let us weave Marrakech into your custom itinerary."</p>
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