import React, { useState } from 'react';
import { ArrowLeft, Instagram, X } from 'lucide-react';
import { SEO } from './SEO';

interface MemoriesPageProps {
  onBack: () => void;
}

const memories = [
  { src: "https://madeformorocco.com/gallery/soufiane/1.jpeg" },
  { src: "https://madeformorocco.com/gallery/soufiane/2.jpeg" },
  { src: "https://madeformorocco.com/gallery/soufiane/3.jpeg" },
  { src: "https://madeformorocco.com/gallery/soufiane/4.jpeg" },
  { src: "https://madeformorocco.com/gallery/soufiane/5.jpeg" },
  { src: "https://madeformorocco.com/gallery/1000044043.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044044.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044045.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044046.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044047.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044048.jpg" },
  { src: "https://madeformorocco.com/gallery/1000044049.jpg" },
];

export const MemoriesPage: React.FC<MemoriesPageProps> = ({ onBack }) => {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Memories & Guest Moments | Made For Morocco" 
         description="A visual journey through the experiences of our guests. See the real moments of joy, discovery, and connection made in Morocco." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=1600&auto=format&fit=crop" 
              alt="Memories" 
              className="w-full h-full object-cover attachment-fixed grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 animate-fade-in">
            <div className="inline-block border border-gold/50 px-6 py-2 bg-indigo/40 backdrop-blur-md mb-6 rounded-full">
               <span className="text-gold font-display tracking-[0.2em] uppercase text-xs md:text-sm">Guest Gallery</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-6 leading-tight">
              Our <span className="text-gold italic font-serif">Memories</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "Every journey tells a story. Here are a few from our travelers."
            </p>
          </div>
      </header>

      {/* Gallery Grid */}
      <main className="py-20 bg-cream min-h-screen">
         <div className="max-w-7xl mx-auto px-6">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
               {memories.map((mem, idx) => (
                 <div 
                   key={idx} 
                   onClick={() => setExpandedImage(mem.src)}
                   className="break-inside-avoid relative group rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-zoom-in"
                 >
                    <img 
                      src={mem.src} 
                      alt={`Memory ${idx + 1}`}
                      className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors duration-500"></div>
                 </div>
               ))}
            </div>

            {/* Instagram CTA */}
            <div className="mt-20 text-center bg-white p-12 border border-indigo/5 shadow-xl rounded-sm">
                <Instagram size={40} className="mx-auto text-gold mb-4" strokeWidth={1.5} />
                <h3 className="text-3xl font-display text-indigo mb-4">Follow Our Journey</h3>
                <p className="font-serif italic text-indigo/60 mb-8 max-w-xl mx-auto">
                   Join our community on Instagram for daily inspiration, behind-the-scenes stories, and live updates from the Kingdom.
                </p>
                <a href="#" className="inline-block px-8 py-4 bg-indigo text-cream font-display tracking-widest hover:bg-gold transition-colors duration-300">
                   @MADEFORMOROCCO
                </a>
            </div>
         </div>
      </main>

      {/* Lightbox Overlay */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-[200] bg-indigo/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12 animate-fade-in"
          onClick={() => setExpandedImage(null)}
        >
           <button 
             className="absolute top-8 right-8 text-gold hover:text-white transition-colors p-2"
             onClick={() => setExpandedImage(null)}
           >
             <X size={40} strokeWidth={1} />
           </button>
           <div className="relative max-w-5xl w-full max-h-[85vh] flex items-center justify-center">
              <img 
                src={expandedImage} 
                alt="Expanded journey moment" 
                className="max-w-full max-h-full object-contain shadow-2xl animate-fade-in-up"
              />
           </div>
        </div>
      )}
    </div>
  );
};