import React from 'react';
import { ArrowRight, ShieldCheck, Map, Camera, PenTool, Sparkles, Compass, Star } from 'lucide-react';

// Defining and exporting experiencesData for use in ExperiencesPage and TourPlanner
export const experiencesData = [
  {
    id: 1,
    category: 'Desert',
    title: 'Sahara Sands: Quad Adventure',
    description: 'Venture into the wild dunes of the Moroccan desert on a high-powered quad bike expedition.',
    image: 'https://madeformorocco.com/img/quad-marrakech.png',
    position: 'center',
    scale: 1
  },
  {
    id: 2,
    category: 'Culinary',
    title: 'Starry Arabian Feasts',
    description: 'Experience the magic of the desert under a starlit canopy with a traditional Moroccan banquet.',
    image: 'https://madeformorocco.com/img/arabian-nights-dinner-experience.png',
    position: 'center',
    scale: 1
  },
  {
    id: 3,
    category: 'Desert',
    title: 'Golden Dune Glamping',
    description: 'Retreat into the silent heart of the Sahara, where luxury meets the wild beauty of the starlit sands.',
    image: 'https://madeformorocco.com/img/sahara-desert-luxe-camp.png',
    position: 'center',
    scale: 1
  },
  {
    id: 4,
    category: 'Artisanal',
    title: 'Art of Moroccan Henna',
    description: 'Immerse yourself in the timeless beauty rituals of Morocco through delicate, symbolic henna patterns.',
    image: 'https://madeformorocco.com/img/moroccan-henna-elegance.jpeg',
    position: 'center',
    scale: 1
  },
  {
    id: 5,
    category: 'Aerial',
    title: 'Sunrise Skies: Hot Air Balloon',
    description: 'Soar above the amber landscapes of Marrakech as the sun paints the horizon from a hot air balloon.',
    image: 'https://madeformorocco.com/img/private-top-vip-hot-air-balloon-flight-north-marrakech-with-breakfast.jpeg',
    position: 'center',
    scale: 1
  },
  {
    id: 6,
    category: 'Trekking',
    title: 'Imperial Equestrian Journey',
    description: 'Gallop through the ochre-hued trails of Marrakech on a graceful journey through scenic desert landscapes.',
    image: 'https://madeformorocco.com/img/horse-riding-essaouira-morocco.png',
    position: 'center',
    scale: 1
  },
  {
    id: 7,
    category: 'Desert',
    title: 'Regal Camel Caravans',
    description: 'Sway through the sun-drenched dunes of the Sahara atop a majestic camel, echoing ancient trade routes.',
    image: 'https://madeformorocco.com/img/sahara-camel-voyage-desert-camel-ride.png',
    position: 'center',
    scale: 1
  },
  {
    id: 8,
    category: 'Trekking',
    title: 'Atlas Peaks Expedition',
    description: 'Trek into the rugged soul of Morocco on a guided journey through awe-inspiring mountain vistas.',
    image: 'https://madeformorocco.com/img/majestic-atlas-and-desert-trek.png',
    position: 'center',
    scale: 1
  },
  {
    id: 9,
    category: 'Artisanal',
    title: 'Master Class: Moroccan Pottery',
    description: 'Mold the clay of tradition with your own hands under the guidance of a master pottery artisan.',
    image: 'https://madeformorocco.com/img/artisan-moroccan-pottery-class.png',
    position: 'center',
    scale: 1
  },
  {
    id: 10,
    category: 'Artisanal',
    title: 'Liquid Gold Discovery',
    description: 'Explore the journey of Morocco’s world-renowned Argan oil in an interactive, hands-on workshop.',
    image: 'https://madeformorocco.com/img/argan-oil-workshop.jpeg',
    position: 'center',
    scale: 1
  },
  {
    id: 11,
    category: 'Culinary',
    title: 'Atelier of Moroccan Flavors',
    description: 'Discover the secrets of authentic Moroccan cuisine in a private cooking class set in a peaceful garden.',
    image: 'https://madeformorocco.com/img/exclusive-moroccan-cooking-class.png',
    position: 'center',
    scale: 1
  },
  {
    id: 13,
    category: 'Culinary',
    title: 'Marrakech Tasting Odyssey',
    description: 'Embark on a flavorful journey through the medina, sampling the spices and traditions of the city.',
    image: 'https://madeformorocco.com/img/moroccan-gastronomy.png',
    position: 'center',
    scale: 1
  },
  {
    id: 14,
    category: 'Coastal',
    title: 'Atlantic Yacht Sanctuary',
    description: 'Navigate the azure Atlantic coast on a private yacht, finding seclusion in hidden Moroccan coves.',
    image: 'https://madeformorocco.com/img/exclusive-private-yacht-experience.png',
    position: 'center',
    scale: 1
  },
  {
    id: 15,
    category: 'Aerial',
    title: 'Skyline Atlas Perspectives',
    description: 'Experience a rare view of the Kingdom, soaring high above the Atlas Mountains and Sahara dunes.',
    image: 'https://madeformorocco.com/img/b4_.jpeg',
    position: 'center',
    scale: 1
  },
  {
    id: 16,
    category: 'Desert',
    title: 'Celestial Desert Wonders',
    description: 'Escape the city lights for the profound stillness of the desert and a private lesson in the night sky.',
    image: 'https://madeformorocco.com/img/desert-stargazing-experience.png',
    position: 'center',
    scale: 1
  },
  {
    id: 17,
    category: 'City Secrets',
    title: 'The Insider’s Souk Guide',
    description: 'Navigate the winding alleys of the Marrakech medina with a private shopping specialist by your side.',
    image: 'https://madeformorocco.com/img/marrakech-insider-souk-guide.png',
    position: 'center',
    scale: 1
  },
  {
    id: 19,
    category: 'Artisanal',
    title: 'Heritage Craft Immersion',
    description: 'Discover the living history of Moroccan craftsmanship in a private workshop with local artisans.',
    image: 'https://madeformorocco.com/img/47.jpeg',
    position: 'center',
    scale: 1
  },
  {
    id: 20,
    category: 'Wellness',
    title: 'Serenity Spa Sanctuary',
    description: 'Find deep peace in the heart of Marrakech with a wellness ritual inspired by ancient healing traditions.',
    image: 'https://madeformorocco.com/img/serenity-spa-sanctuary-marrakech.png',
    position: 'center',
    scale: 1
  },
  {
    id: 21,
    category: 'Desert',
    title: 'Agafay Stone Desert Escape',
    description: "Traverse the silent majesty of the stone desert, just a whisper away from the city's vibrant walls.",
    image: 'https://madeformorocco.com/img/agafay-stone-desert-escape.png',
    position: 'center',
    scale: 1
  },
  {
    id: 22,
    category: 'City Secrets',
    title: 'Equestrian Majesty Performance',
    description: 'Witness the noble spirit of the Kingdom come alive in a spectacular display of Moroccan horsemanship.',
    image: 'https://madeformorocco.com/img/equestrian-majesty-performance-marrakech.png',
    position: 'center',
    scale: 1
  },
  {
    id: 24,
    category: 'Wellness',
    title: 'Sunrise Dunes Yoga',
    description: 'Find balance in the golden silence of the desert as dawn paints the sky during a private yoga flow.',
    image: 'https://madeformorocco.com/img/marrakech-sunrise-dunes-yoga.png',
    position: 'center',
    scale: 1
  },
  {
    id: 25,
    category: 'Coastal',
    title: 'Atlantic Shore Serenity',
    description: 'Awaken your senses to the rhythm of the waves with a private yoga session on the breezy Atlantic coast.',
    image: 'https://madeformorocco.com/img/atlantic-shore-serenity-essaouira.png',
    position: 'center',
    scale: 1
  },
  {
    id: 27,
    category: 'Culinary',
    title: 'Atlas Berber Feast',
    description: 'Venture into the Berber countryside for an authentic gourmet lunch with spectacular mountain views.',
    image: 'https://madeformorocco.com/img/atlas-berber-feast.png',
    position: 'center',
    scale: 1
  }
];

interface ExclusiveExperiencesProps {
  onNavigate: (page: string) => void;
}

export const ExclusiveExperiences: React.FC<ExclusiveExperiencesProps> = ({ onNavigate }) => {
  return (
    <section id="exclusive-activities" className="bg-white py-12 md:py-20 relative overflow-hidden border-t border-indigo/5">
      {/* Texture Layer */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-pattern-subtle"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* SEO Optimized Text Content - Left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                 <div className="h-[1px] w-6 bg-gold/60"></div>
                 <span className="text-gold font-display tracking-[0.4em] text-[9px] uppercase">Bespoke Travel Agency Morocco</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display text-indigo leading-[1.1] tracking-tighter uppercase">
                Private <span className="italic font-serif text-gold lowercase">Morocco Tours</span>
              </h2>
              <p className="text-indigo/70 font-serif italic text-lg leading-relaxed max-w-xl">
                Elevate your travel expectations. We don't just plan trips; we architect exclusive <strong>Morocco Private Tours</strong> tailored for the discerning voyager.
              </p>
            </div>

            {/* High-Density Features */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4">
               <div className="flex items-start gap-3">
                  <div className="mt-1 text-gold"><Sparkles size={14} strokeWidth={1.5} /></div>
                  <p className="text-[11px] font-display text-indigo/60 tracking-widest uppercase">Custom Itineraries</p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="mt-1 text-gold"><Map size={14} strokeWidth={1.5} /></div>
                  <p className="text-[11px] font-display text-indigo/60 tracking-widest uppercase">Heritage Guides</p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="mt-1 text-gold"><ShieldCheck size={14} strokeWidth={1.5} /></div>
                  <p className="text-[11px] font-display text-indigo/60 tracking-widest uppercase">VIP Logistics</p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="mt-1 text-gold"><Camera size={14} strokeWidth={1.5} /></div>
                  <p className="text-[11px] font-display text-indigo/60 tracking-widest uppercase">Secret Access</p>
               </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center gap-6">
               <button 
                  onClick={() => onNavigate('atlas-route')}
                  className="w-full sm:w-auto relative inline-flex items-center justify-center gap-10 px-12 py-5 bg-gold text-indigo font-display font-bold tracking-[0.4em] text-[11px] uppercase shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 group overflow-hidden"
               >
                  <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative z-10">Tour Planner</span>
                  <ArrowRight size={16} className="relative z-10 group-hover:translate-x-2 transition-transform" strokeWidth={1.5} />
               </button>
               <div className="text-center sm:text-left">
                  <p className="text-[10px] font-display text-indigo/30 tracking-[0.2em] uppercase">Marrakech • Fes • Sahara • Atlas</p>
                  <p className="text-[9px] font-serif italic text-indigo/40">Luxury Travel Reimagined since 2004</p>
               </div>
            </div>
          </div>

          {/* New Requested Image with Slogan Overlay - Right */}
          <div className="lg:col-span-5 relative group">
             <div className="relative aspect-square overflow-hidden shadow-2xl rounded-sm">
                {/* Decorative Elements */}
                <div className="absolute inset-0 border-[12px] border-white z-10"></div>
                <div className="absolute inset-0 border border-gold/10 z-20 m-1"></div>
                
                <img 
                   src="https://madeformorocco.com/img/bespoke-morocco.png" 
                   alt="Bespoke Morocco Private Tours" 
                   className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                />
                
                {/* New Slogan Overlay - Styled to blend with image */}
                <div className="absolute bottom-12 left-0 right-0 z-30 flex justify-center">
                   <div className="bg-indigo/90 backdrop-blur-md px-8 py-4 border-l-4 border-gold shadow-2xl transform transition-transform duration-500 group-hover:-translate-y-2">
                      <span className="block font-display text-gold tracking-[0.3em] text-[8px] uppercase mb-1">Redefining Discovery</span>
                      <p className="font-serif italic text-white text-base">"Your Vision, Our Mastery."</p>
                   </div>
                </div>
                
                {/* Experience Badge */}
                <div className="absolute top-16 right-16 z-30 w-16 h-16 bg-white border border-gold/20 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-700 shadow-xl">
                   <div className="text-center">
                      <Star size={12} className="text-gold mx-auto mb-1" fill="currentColor" />
                      <span className="font-display text-[7px] text-indigo tracking-widest uppercase">Private</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
      
      {/* Subtle branding background text */}
      <div className="absolute -bottom-12 -left-12 text-[12rem] font-display text-indigo/[0.015] select-none pointer-events-none uppercase tracking-tighter -rotate-12">
        Ait
      </div>
    </section>
  );
};