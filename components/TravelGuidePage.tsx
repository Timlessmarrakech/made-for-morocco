import React from 'react';
import { ArrowLeft, ArrowRight, Compass, Map, Sun, Plane, Users, Info, ChevronRight } from 'lucide-react';
import { SEO } from './SEO';

interface TravelGuidePageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const TravelGuidePage: React.FC<TravelGuidePageProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="The Definitive Morocco Travel Guide" 
         description="Discover the soul of the Kingdom. Our curated guide covers everything from the best times to visit to the hidden gems of the Sahara." 
      />
      
      {/* Hero Header */}
      <header className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=1600&auto=format&fit=crop" 
              alt="Moroccan Architecture" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/60 backdrop-blur-[1px]"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
             <div className="bg-indigo p-10 md:p-20 border border-gold shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-pattern-subtle opacity-10 pointer-events-none"></div>
                <div className="absolute inset-3 border border-gold/30 pointer-events-none"></div>
                
                <div className="relative z-10">
                  <span className="text-gold font-display tracking-[0.5em] uppercase text-[10px] md:text-xs mb-6 block">The Kingdom Unveiled</span>
                  <h1 className="text-4xl md:text-7xl font-display text-white uppercase leading-tight mb-4">
                    Travel Guide
                  </h1>
                  <p className="text-gold italic font-serif text-xl md:text-2xl lowercase">
                    Navigating the soul of Morocco
                  </p>
                </div>
             </div>
          </div>
      </header>

      {/* Introduction: What to Expect */}
      <main className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-center gap-4">
               <div className="h-[1px] w-12 bg-gold"></div>
               <span className="text-terracotta font-display tracking-[0.3em] text-xs uppercase">The Experience</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display text-indigo leading-tight uppercase">
              Beyond the <br/><span className="italic font-serif text-gold lowercase">Ordinary Map</span>
            </h2>
            <p className="text-lg md:text-xl font-serif text-indigo/80 leading-relaxed italic">
              "Morocco is a sensory masterpiece—a destination that often inspires travelers to begin planning their second journey before the first has even concluded."
            </p>
            <p className="text-indigo/70 leading-relaxed">
              Geographically majestic and culturally profound, the Kingdom offers a kaleidoscope of landscapes. From the cosmopolitan ports of the North to the snow-capped Atlas peaks and the infinite golden silence of the Sahara, every mile tells a different story. 
              Whether you seek the thrill of a desert summit, the serenity of a coastal retreat, or the intricate artistry of ancient medinas, Made For Morocco invites you to experience a land that defies simple definition.
            </p>
          </div>
          <div className="relative animate-fade-in">
             <div className="absolute inset-0 border border-gold translate-x-6 translate-y-6 -z-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=800&auto=format&fit=crop" 
               alt="Traditional Moroccan Entrance" 
               className="w-full h-auto shadow-2xl"
             />
          </div>
        </div>

        {/* Culture & Planning Section */}
        <section className="bg-white p-12 md:p-24 shadow-2xl rounded-sm border-t-8 border-gold mb-32">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center">
              <Compass className="text-gold mx-auto mb-6" size={40} strokeWidth={1} />
              <h3 className="text-3xl font-display text-indigo mb-8 uppercase tracking-widest">Planning Your Odyssey</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-6">
                <h4 className="font-display text-indigo text-xs uppercase tracking-[0.3em] flex items-center gap-3">
                  <GlobeIcon className="text-gold" /> The Cultural Bridge
                </h4>
                <p className="text-sm text-indigo/70 leading-relaxed">
                  Situated at the intersection of Africa and Europe, Morocco is a constitutional monarchy where tradition dances with 21st-century progress. It is a land of tolerance and warmth, where three major cities are led by female mayors and the King’s presence is a symbol of enduring stability.
                </p>
                <p className="text-sm text-indigo/70 leading-relaxed">
                  While predominantly Muslim, the indigenous Amazigh (Berber) influence introduces a matriarchal reverence that shapes the family soul of the nation.
                </p>
              </div>
              <div className="space-y-6">
                <h4 className="font-display text-indigo text-xs uppercase tracking-[0.3em] flex items-center gap-3">
                  <LanguagesIcon className="text-gold" /> Language & Wisdom
                </h4>
                <p className="text-sm text-indigo/70 leading-relaxed">
                  Most Moroccans are naturally multilingual, often switching between Arabic, French, and local Amazigh dialects before leaving school. You will encounter <strong>Darija</strong>, the colorful language of the streets, which adds a layer of complexity that only a local Made For Morocco guide can truly help you decode.
                </p>
                <div className="bg-indigo/5 p-4 italic text-xs border-l-2 border-gold">
                  Expert advice: To travel without a guide in Morocco is to see the skin of the country but never its heartbeat.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Best Times to Visit (Posts Preview) */}
        <section className="mb-32">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-4">
                <span className="text-terracotta font-display tracking-[0.3em] text-[10px] uppercase">Curated Wisdom</span>
                <h2 className="text-3xl md:text-4xl font-display text-indigo">Seasonal Perspectives</h2>
              </div>
              <div className="h-[1px] flex-grow bg-gold/20 hidden md:block"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "When to Visit", date: "Expert Guide", img: "https://images.unsplash.com/photo-1542366172-ffed3bebb7db?q=80&w=400&auto=format&fit=crop" },
                { title: "Winter Packing", date: "Essential List", img: "https://images.unsplash.com/photo-1532279248814-7683684d7184?q=80&w=400&auto=format&fit=crop" },
                { title: "Summer Packing", date: "Desert Needs", img: "https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?q=80&w=400&auto=format&fit=crop" }
              ].map((post, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative h-64 overflow-hidden mb-6">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <span className="text-gold font-display text-[9px] uppercase tracking-[0.3em]">{post.date}</span>
                  <h4 className="text-xl font-serif text-indigo group-hover:text-terracotta transition-colors mt-2">{post.title}</h4>
                  <div className="flex items-center gap-2 mt-4 text-[10px] font-bold tracking-widest text-indigo/40 group-hover:text-indigo uppercase transition-colors">
                    Read More <ChevronRight size={14} />
                  </div>
                </div>
              ))}
           </div>
        </section>

        {/* Getting Around (Cards with Context) */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <Plane className="text-gold mx-auto mb-4" size={32} strokeWidth={1} />
            <h3 className="text-3xl font-display text-indigo uppercase tracking-widest">The Logistical Art</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Air Travel",
                desc: "Morocco is conveniently accessible from Europe and North America. Mohammed V in Casablanca serves as the primary gateway, offering a breathtaking first glimpse of the Atlantic skyline.",
                icon: <Plane size={24} className="text-gold" />
              },
              {
                title: "City Transport",
                desc: "Navigating Marrakech or Fes requires patience and local insight. From 'Petit Taxis' to private transfers, we handle the intricacies of urban movement so you can focus on the sights.",
                icon: <CarIcon size={24} className="text-gold" />
              },
              {
                title: "Desert Expeditions",
                desc: "Traversing the dunes of Merzouga or Zagora is best done with a guided 4x4. We ensure safe, comfortable, and awe-inspiring passage into the golden heart of the Sahara.",
                icon: <Map size={24} className="text-gold" />
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 border border-gold/10 hover:border-gold/30 transition-all hover:shadow-xl">
                <div className="mb-6">{item.icon}</div>
                <h4 className="font-display text-indigo text-lg mb-4 uppercase tracking-widest">{item.title}</h4>
                <p className="text-sm text-indigo/60 leading-relaxed mb-6">{item.desc}</p>
                <button className="text-[10px] font-bold text-gold uppercase tracking-widest hover:text-indigo transition-colors flex items-center gap-2">
                  READ THE GUIDE <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Places to Visit (Posts Placeholder) */}
        <section className="mb-32">
           <div className="flex items-center gap-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-display text-indigo uppercase tracking-widest">Iconic Landmarks</h2>
              <div className="h-[1px] flex-grow bg-gold/20"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Marrakech Attractions", tag: "The Red City", img: "https://madeformorocco.com/tours_images/home_tour_cards/koutoubia-mosque-minaret-located-at-medina-quarter-of-marrakesh-morocco-balate-dorin.jpg" },
                { name: "The Sahara Deserts", tag: "Golden Sands", img: "https://images.unsplash.com/photo-1535191198992-fe460a2d0af1?q=80&w=400&auto=format&fit=crop" },
                { name: "Imperial Cities", tag: "Ancient Souls", img: "https://images.unsplash.com/photo-1553898439-93ac04cfe972?q=80&w=400&auto=format&fit=crop" },
                { name: "Blue Chefchaouen", tag: "The Blue Pearl", img: "https://plus.unsplash.com/premium_photo-1697729733847-0ed51661e005?q=80&w=400&auto=format&fit=crop" }
              ].map((place, idx) => (
                <div key={idx} className="group relative h-96 overflow-hidden">
                  <img src={place.img} alt={place.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo/90 via-indigo/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-gold font-display text-[8px] uppercase tracking-[0.3em]">{place.tag}</span>
                    <h5 className="text-white font-serif text-lg md:text-xl group-hover:text-gold transition-colors">{place.name}</h5>
                  </div>
                </div>
              ))}
           </div>
        </section>

        {/* Final CTA */}
        <div className="text-center py-20 bg-indigo relative overflow-hidden group shadow-2xl">
           <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none"></div>
           <div className="relative z-10">
              <span className="text-gold font-display tracking-[0.4em] text-[10px] uppercase mb-4 block">Craft Your Narrative</span>
              <h3 className="text-3xl md:text-5xl font-display text-white mb-8 uppercase tracking-wider">Ready to See it for Yourself?</h3>
              <p className="font-serif italic text-cream/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto px-6">
                "Planning with professionals transforms a simple vacation into an indelible memory. Morocco awaits your arrival."
              </p>
              <button 
                onClick={() => onNavigate('atlas-route')}
                className="px-12 py-5 bg-gold text-indigo font-display tracking-[0.3em] text-[10px] hover:bg-white transition-all duration-500 uppercase shadow-lg inline-flex items-center gap-3"
              >
                Start Designing Your Journey <ArrowRight size={14} />
              </button>
           </div>
        </div>
      </main>
    </div>
  );
};

// Internal sub-icons for cleaner code
const GlobeIcon = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
);
const LanguagesIcon = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
);
const CarIcon = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
);

export default TravelGuidePage;