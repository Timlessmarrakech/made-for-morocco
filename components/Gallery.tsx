import React, { useState } from 'react';
import { Plus, X, ChevronDown, ChevronUp } from 'lucide-react';

const allImages = [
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

export const Gallery: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const initialCount = 8;
  const displayedImages = showAll ? allImages : allImages.slice(0, initialCount);

  return (
    <section id="gallery" className="py-24 bg-cream text-indigo relative overflow-hidden">
       <div className="absolute inset-0 bg-pattern-subtle opacity-10 pointer-events-none"></div>
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
             <span className="text-terracotta font-display tracking-[0.3em] uppercase text-xs mb-3 block">Guest Chronicles</span>
             <h2 className="text-4xl md:text-6xl font-display text-indigo uppercase">Captured Moments</h2>
             <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
             <p className="font-serif italic text-indigo/70 mt-4 max-w-2xl mx-auto text-lg">
               "The true magic of the Kingdom is found in the joy of those who explore it."
             </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 transition-all duration-700 ease-in-out">
             {displayedImages.map((img, idx) => (
               <div 
                 key={idx} 
                 onClick={() => setExpandedImage(img.src)}
                 className="relative aspect-square overflow-hidden rounded-sm group shadow-lg hover:shadow-2xl transition-all duration-500 cursor-zoom-in animate-fade-in"
               >
                  <img 
                    src={img.src} 
                    alt={`Journey moment ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors duration-500"></div>
               </div>
             ))}
          </div>

          {allImages.length > initialCount && (
            <div className="text-center">
              <button 
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-3 px-10 py-4 bg-indigo text-gold font-display tracking-widest text-sm hover:bg-gold hover:text-indigo transition-all duration-500 shadow-xl group uppercase"
              >
                {showAll ? (
                  <>SHOW LESS <ChevronUp size={16} /></>
                ) : (
                  <>VIEW ALL MOMENTS <Plus size={16} className="group-hover:rotate-90 transition-transform" /></>
                )}
              </button>
            </div>
          )}
       </div>

       {/* Lightbox / Expanded Image Overlay */}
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
    </section>
  );
};