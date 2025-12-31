import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SEO } from './SEO';

interface DestinationsPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const destinations = [
  {
    slug: "marrakech",
    name: "Marrakech",
    subtitle: "The Red City",
    desc: "A sensory labyrinth of ancient souks, secret gardens, and palatial riots of color. The beating heart of Morocco.",
    img: "https://images.unsplash.com/photo-1585004607620-fb4c44331e73?q=80&w=870&auto=format&fit=crop",
  },
  {
    slug: "merzouga",
    name: "Merzouga",
    subtitle: "The Sahara",
    desc: "Golden dunes stretching to infinity. Experience the profound silence and starry skies of the desert.",
    img: "https://images.unsplash.com/photo-1535191198992-fe460a2d0af1?q=80&w=1631&auto=format&fit=crop",
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    subtitle: "The Blue Pearl",
    desc: "A mountain sanctuary painted in calming shades of infinite azure, nestled in the Rif Mountains.",
    img: "https://plus.unsplash.com/premium_photo-1697729733847-0ed51661e005?q=80&w=870&auto=format&fit=crop",
  },
  {
    slug: "fes",
    name: "Fes",
    subtitle: "Imperial Soul",
    desc: "The world's largest car-free urban area. A medieval masterpiece of tanneries, madrasas, and artisans.",
    img: "https://images.unsplash.com/photo-1553898439-93ac04cfe972?q=80&w=774&auto=format&fit=crop",
  }
];

export const DestinationsPage: React.FC<DestinationsPageProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Destinations | Made For Morocco" 
         description="Explore the imperial cities and landscapes of Morocco. From Marrakech to the Sahara, discover our key destinations." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop" 
              alt="Morocco Landscape" 
              className="w-full h-full object-cover attachment-fixed"
            />
            <div className="absolute inset-0 bg-indigo/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 animate-fade-in">
            <div className="inline-block border border-gold/50 px-6 py-2 bg-indigo/40 backdrop-blur-md mb-6 rounded-full">
               <span className="text-gold font-display tracking-[0.2em] uppercase text-xs md:text-sm">Kingdom of Wonders</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-6 leading-tight">
              Our <span className="text-gold italic font-serif">Destinations</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "A mosaic of landscapes, each telling a different story of time and beauty."
            </p>
          </div>
      </header>

      {/* Destinations Grid */}
      <main className="py-20 bg-cream">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
               {destinations.map((dest) => (
                 <div 
                   key={dest.slug} 
                   className="group cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-sm overflow-hidden border border-indigo/5"
                   onClick={() => {
                     onNavigate(dest.slug);
                     window.scrollTo(0, 0);
                   }}
                 >
                    <div className="relative h-96 overflow-hidden">
                       <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-4 py-2 text-xs font-display tracking-widest text-indigo z-10 flex items-center gap-2 shadow-md">
                          <MapPin size={12} className="text-gold" /> Explore
                       </div>
                       <img 
                         src={dest.img} 
                         alt={dest.name} 
                         className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                       />
                       <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors duration-300"></div>
                    </div>
                    
                    <div className="p-8 md:p-10 relative">
                       {/* Decorative line */}
                       <div className="absolute top-0 left-10 right-10 h-[1px] bg-gold/20"></div>

                      <p className="text-xs font-display tracking-widest text-terracotta uppercase mb-3">{dest.subtitle}</p>
                      <h3 className="text-4xl font-serif text-indigo mb-4 group-hover:text-gold transition-colors">{dest.name}</h3>
                      <p className="text-indigo/70 leading-relaxed mb-8 font-serif">{dest.desc}</p>
                      
                      <div className="flex items-center justify-between">
                         <span className="text-xs font-bold text-gold flex items-center gap-2 group-hover:gap-4 transition-all duration-300 uppercase tracking-wider">
                            DISCOVER <ArrowRight size={14} />
                         </span>
                      </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </main>
    </div>
  );
};