import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { SEO } from './SEO';

interface ToursPageProps {
  onBack: () => void;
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

export const ToursPage: React.FC<ToursPageProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Our Tours | Made For Morocco" 
         description="Explore our curated collection of luxury private tours in Morocco. From the Imperial Cities to the Sahara Desert, find your perfect journey." 
      />
      
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop" 
              alt="Morocco Tours" 
              className="w-full h-full object-cover attachment-fixed"
            />
            <div className="absolute inset-0 bg-indigo/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 animate-fade-in">
            <div className="inline-block border border-gold/50 px-6 py-2 bg-indigo/40 backdrop-blur-md mb-6 rounded-full">
               <span className="text-gold font-display tracking-[0.2em] uppercase text-xs md:text-sm">Curated Collections</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-6 leading-tight">
              Our <span className="text-gold italic font-serif">Tours</span>
            </h1>
            <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              "Choose from our signature itineraries or let them inspire a journey uniquely yours."
            </p>
          </div>
      </header>

      {/* Tours Grid */}
      <main className="py-20 bg-cream">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
               {collections.map((item) => (
                 <div 
                   key={item.slug} 
                   className="group cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-sm overflow-hidden border border-indigo/5"
                   onClick={() => {
                     onNavigate(item.slug);
                     window.scrollTo(0, 0);
                   }}
                 >
                    <div className="relative h-80 overflow-hidden">
                       <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-4 py-2 text-xs font-display tracking-widest text-indigo z-10 flex items-center gap-2 shadow-md">
                          <Clock size={12} className="text-gold" /> {item.duration}
                       </div>
                       <img 
                         src={item.image} 
                         alt={item.title} 
                         className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors duration-300"></div>
                    </div>
                    
                    <div className="p-8 md:p-10">
                      <p className="text-xs font-display tracking-widest text-terracotta uppercase mb-3">{item.subtitle}</p>
                      <h3 className="text-3xl font-serif text-indigo mb-6 group-hover:text-gold transition-colors">{item.title}</h3>
                      <div className="flex items-center justify-between border-t border-indigo/10 pt-6">
                         <span className="text-sm font-sans text-indigo/60">View Itinerary</span>
                         <span className="w-10 h-10 rounded-full border border-indigo/20 flex items-center justify-center text-indigo group-hover:bg-indigo group-hover:text-white transition-all duration-300">
                            <ArrowRight size={16} />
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