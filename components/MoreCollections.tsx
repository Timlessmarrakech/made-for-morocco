import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

interface MoreCollectionsProps {
  current: string;
  onNavigate: (page: string) => void;
}

const collections = [
  {
    slug: 'imperial-grandeur',
    title: "Imperial Grandeur: Heritage Tour",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop",
    duration: "8 DAYS",
    subtitle: "Cities of Kings"
  },
  {
    slug: 'family-tour',
    title: "Family Tour: Adventure",
    image: "https://www.madeformorocco.com/tours_images/home_tour_cards/family-tours-in-Moroccoo.webp",
    duration: "12 DAYS",
    subtitle: "Memories Made Together"
  },
  {
    slug: 'atlantic-rhythms',
    title: "Taste & Treasures: Culinary Arts",
    image: "https://www.madeformorocco.com/tours_images/home_tour_cards/gastronomy_tour.jpg",
    duration: "14 DAYS",
    subtitle: "Indulgence & Discovery"
  },
  {
    slug: 'atlas-route',
    title: "Bespoke Morocco: Custom Tour",
    image: "https://www.madeformorocco.com/tours_images/home_tour_cards/customized_morocco_tour.jpeg",
    duration: "ANY",
    subtitle: "Your Vision"
  }
];

export const MoreCollections: React.FC<MoreCollectionsProps> = ({ current, onNavigate }) => {
  const others = collections.filter(c => c.slug !== current);

  return (
    <section className="py-20 bg-cream border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
           <div>
             <span className="text-terracotta font-display tracking-[0.2em] uppercase text-xs">Continue the Journey</span>
             <h3 className="text-3xl font-display text-indigo mt-2">You May Also Like</h3>
           </div>
           <button onClick={() => onNavigate('home')} className="hidden md:block text-xs font-display tracking-widest text-gold hover:text-indigo transition-colors uppercase border-b border-transparent hover:border-indigo pb-1">View All Collections</button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
           {others.map((item) => (
             <div 
               key={item.slug} 
               className="group cursor-pointer bg-white shadow-sm hover:shadow-xl transition-all duration-300"
               onClick={() => {
                 onNavigate(item.slug);
                 window.scrollTo(0, 0);
               }}
             >
                <div className="relative h-64 overflow-hidden">
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 text-[10px] font-display tracking-widest text-indigo z-10 flex items-center gap-1 shadow-sm">
                      <Clock size={10} className="text-gold" /> {item.duration}
                   </div>
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                   />
                   <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors duration-300"></div>
                </div>
                
                <div className="p-6">
                  <p className="text-[10px] font-display tracking-widest text-indigo/40 uppercase mb-2">{item.subtitle}</p>
                  <h4 className="text-xl font-serif text-indigo mb-4">{item.title}</h4>
                  <span className="text-xs font-bold text-gold flex items-center gap-2 group-hover:gap-3 transition-all duration-300 uppercase tracking-wider">
                     EXPLORE <ArrowRight size={12} />
                  </span>
                </div>
             </div>
           ))}
        </div>

        <div className="mt-8 text-center md:hidden">
            <button onClick={() => onNavigate('home')} className="text-xs font-display tracking-widest text-gold hover:text-indigo transition-colors uppercase border-b border-gold pb-1">View All Collections</button>
        </div>
      </div>
    </section>
  );
};