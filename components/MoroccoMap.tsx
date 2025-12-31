import React, { useState } from 'react';
import { MapPin, Star, ArrowRight, Camera, Info } from 'lucide-react';

interface RegionData {
  id: string;
  name: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  path: string;
  labelPos: { x: number; y: number };
}

const regions: RegionData[] = [
  {
    id: "north",
    name: "The North",
    title: "Mediterranean Breezes & Blue Alleys",
    description: "Where the Mediterranean meets the Atlantic. Home to the cosmopolitan energy of Tangier and the 'Blue Pearl' of Chefchaouen nestled in the Rif Mountains.",
    highlights: ["Chefchaouen Blue Medina", "Tangier Kasbah", "Akchour Waterfalls"],
    image: "https://plus.unsplash.com/premium_photo-1697729733847-0ed51661e005?q=80&w=870&auto=format&fit=crop",
    path: "M205,15 L220,10 L235,15 L245,25 L235,45 L215,50 L205,35 Z",
    labelPos: { x: 215, y: 25 }
  },
  {
    id: "heartland",
    name: "Imperial Heartland",
    title: "The Spiritual & Historic Soul",
    description: "The medieval core of the Kingdom. Explore Fes, the world's largest car-free urban zone, and the Roman ruins of Volubilis, spanning centuries of history.",
    highlights: ["Fes El Bali Medina", "Roman Volubilis", "Meknes Imperial Gates"],
    image: "https://images.unsplash.com/photo-1553898439-93ac04cfe972?q=80&w=774&auto=format&fit=crop",
    path: "M215,50 L235,45 L255,55 L265,85 L240,105 L210,95 L205,70 Z",
    labelPos: { x: 235, y: 75 }
  },
  {
    id: "coast",
    name: "Atlantic Coast",
    title: "Cosmopolitan Vibes & Royal Heritage",
    description: "Home to the modern metropolis of Casablanca and the refined capital of Rabat. A perfect blend of contemporary life and ancient fortifications.",
    highlights: ["Hassan II Mosque", "Oudayas Kasbah", "Art Deco Casablanca"],
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop",
    path: "M180,60 L205,55 L215,70 L210,95 L185,110 L170,90 Z",
    labelPos: { x: 190, y: 80 }
  },
  {
    id: "marrakech",
    name: "Marrakech & Atlas",
    title: "The Red City & High Atlas Peaks",
    description: "The beating heart of Morocco. From the vibrant Jemaa el-Fnaa square to the snow-capped High Atlas Mountains, this region is the peak of Moroccan luxury.",
    highlights: ["Majorelle Garden", "High Atlas Trekking", "Agafay Stone Desert"],
    image: "https://images.unsplash.com/photo-1585004607620-fb4c44331e73?q=80&w=870&auto=format&fit=crop",
    path: "M150,110 L185,110 L210,135 L190,175 L145,165 L135,135 Z",
    labelPos: { x: 165, y: 135 }
  },
  {
    id: "sahara",
    name: "Golden Sahara",
    title: "Endless Dunes & Desert Magic",
    description: "A land of palm oases and towering orange dunes. Experience the silence of the Sahara under infinite stars in Merzouga and the Draa Valley.",
    highlights: ["Erg Chebbi Dunes", "Valley of 1000 Kasbahs", "Dades Gorge"],
    image: "https://images.unsplash.com/photo-1535191198992-fe460a2d0af1?q=80&w=1631&auto=format&fit=crop",
    path: "M210,135 L240,105 L270,120 L280,180 L230,225 L190,175 Z",
    labelPos: { x: 240, y: 160 }
  },
  {
    id: "south",
    name: "The Deep South",
    title: "Argan Valleys & Atlantic Sands",
    description: "The wild, windy soul of Morocco. Known for the seaside fortress of Essaouira and the vast, golden coastal dunes stretching towards Dakhla.",
    highlights: ["Essaouira Ramparts", "Dakhla Lagoon", "Sidi Kaouki Beach"],
    image: "https://images.unsplash.com/photo-1515386474292-47555758ef2e?q=80&w=774&auto=format&fit=crop",
    path: "M135,135 L145,165 L130,220 L70,320 L20,380 L10,360 L40,250 L90,140 Z",
    labelPos: { x: 80, y: 250 }
  }
];

export const MoroccoMap: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<RegionData>(regions[3]); // Default Marrakech

  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-pattern-subtle opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-display tracking-[0.4em] text-xs uppercase block mb-3">Geographic Soul</span>
          <h2 className="text-4xl md:text-5xl font-display text-indigo">The Regions of Morocco</h2>
          <p className="font-serif italic text-indigo/60 mt-4 max-w-2xl mx-auto text-lg">
            "Navigate the diverse kingdoms within the Kingdom. From Mediterranean shores to the deep Sahara sands."
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* MAP DISPLAY (Left 7 Columns) */}
          <div className="lg:col-span-7 relative flex justify-center items-center h-[500px] md:h-[750px] bg-white shadow-2xl rounded-sm border border-gold/10 p-4 md:p-12 overflow-hidden group">
            
            {/* Compass Rose Decoration */}
            <div className="absolute top-8 left-8 opacity-20 hidden md:block animate-spin-slow">
               <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="#A98F4F">
                  <path d="M50 5 L50 95 M5 50 L95 50 M20 20 L80 80 M80 20 L20 80" strokeWidth="0.5"/>
                  <circle cx="50" cy="50" r="10" strokeWidth="1"/>
                  <text x="46" y="15" fontSize="8" className="font-display">N</text>
               </svg>
            </div>

            <svg 
              viewBox="0 0 300 400" 
              className="w-full h-full drop-shadow-sm select-none"
            >
              {/* Subtle Grid Lines for "Cartography" look */}
              <g className="opacity-[0.03]">
                 {[...Array(10)].map((_, i) => <line key={`h${i}`} x1="0" y1={i*40} x2="300" y2={i*40} stroke="#2E294E" />)}
                 {[...Array(10)].map((_, i) => <line key={`v${i}`} x1={i*30} y1="0" x2={i*30} y2="400" stroke="#2E294E" />)}
              </g>

              {/* Exact Administrative Paths */}
              <g className="map-layers">
                {regions.map((region) => (
                  <path
                    key={region.id}
                    d={region.path}
                    className={`cursor-pointer transition-all duration-700 transform-gpu hover:stroke-gold hover:stroke-[1.5px] ${
                      activeRegion.id === region.id 
                        ? 'fill-gold/90 stroke-gold drop-shadow-md' 
                        : 'fill-indigo/5 stroke-indigo/20 hover:fill-indigo/10'
                    }`}
                    onClick={() => setActiveRegion(region)}
                  />
                ))}
              </g>

              {/* City Markers - Precisely Placed */}
              <g className="city-markers pointer-events-none">
                 {/* Tangier */}
                 <circle cx="218" cy="18" r="1.5" fill="#2E294E" />
                 {/* Rabat */}
                 <circle cx="188" cy="65" r="1.5" fill="#2E294E" />
                 {/* Fes */}
                 <circle cx="232" cy="78" r="1.5" fill="#2E294E" />
                 {/* Marrakech */}
                 <circle cx="152" cy="142" r="1.5" fill="#2E294E" />
                 {/* Dakhla */}
                 <circle cx="35" cy="345" r="1.5" fill="#2E294E" />
              </g>

              {/* Selection Indicator Ring */}
              <circle 
                 cx={activeRegion.labelPos.x} 
                 cy={activeRegion.labelPos.y} 
                 r="4" 
                 fill="none" 
                 stroke="#A98F4F" 
                 strokeWidth="0.5"
                 className="animate-ping opacity-40"
              />
            </svg>

            {/* Map Controls Tip */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-indigo/80 backdrop-blur px-4 py-1.5 rounded-full flex items-center gap-2 border border-gold/30">
               <Info size={12} className="text-gold" />
               <span className="text-[10px] font-display text-cream tracking-widest uppercase">Click a region to explore</span>
            </div>
          </div>

          {/* REGION DETAILS (Right 5 Columns) */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-white p-8 md:p-12 shadow-2xl rounded-sm border-t-8 border-gold h-full flex flex-col relative animate-fade-in" key={activeRegion.id}>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo/5 rounded-full flex items-center justify-center text-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-gold font-display tracking-[0.2em] text-xs uppercase block">Kingdom Region</span>
                  <h3 className="text-2xl font-display text-indigo">{activeRegion.name}</h3>
                </div>
              </div>

              <h4 className="text-3xl md:text-4xl font-serif text-indigo mb-6 italic leading-snug">
                {activeRegion.title}
              </h4>

              <div className="mb-8 relative h-48 md:h-64 overflow-hidden rounded-sm group shadow-lg">
                <img 
                  src={activeRegion.image} 
                  alt={activeRegion.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-indigo/20 mix-blend-multiply"></div>
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur px-4 py-2 flex items-center gap-2 shadow-sm">
                   <Camera size={14} className="text-gold" />
                   <span className="text-[10px] font-display text-indigo tracking-widest uppercase">View Gallery</span>
                </div>
              </div>

              <p className="font-serif text-lg text-indigo/70 leading-relaxed mb-8 flex-grow">
                {activeRegion.description}
              </p>

              <div className="space-y-6 mb-10 bg-indigo/5 p-6 rounded-sm">
                <h5 className="font-display text-[10px] tracking-[0.3em] text-indigo/50 uppercase border-b border-indigo/10 pb-2">Signature Experiences</h5>
                <div className="grid grid-cols-1 gap-3">
                  {activeRegion.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-3 group">
                      <div className="w-5 h-5 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300">
                        <Star size={10} fill="currentColor" />
                      </div>
                      <span className="text-sm font-sans text-indigo/80 group-hover:text-indigo transition-colors">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-5 bg-indigo text-gold font-display tracking-[0.2em] text-xs hover:bg-gold hover:text-indigo transition-all duration-500 flex items-center justify-center gap-3 shadow-xl uppercase">
                Explore Our {activeRegion.name} Collection <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>
      
      {/* Decorative text behind map */}
      <div className="absolute bottom-0 left-0 text-[15rem] font-display text-indigo/[0.02] -mb-20 -ml-20 pointer-events-none select-none uppercase">
        Maroc
      </div>
    </section>
  );
};