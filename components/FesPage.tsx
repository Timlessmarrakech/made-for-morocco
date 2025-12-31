import React from 'react';
import { ArrowLeft, MapPin, Calendar, Camera, Wallet, Utensils, Info, Sun, Star, ShoppingBag, Hammer, Scroll } from 'lucide-react';
import { SEO } from './SEO';

interface FesPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export const FesPage: React.FC<FesPageProps> = ({ onBack, onNavigate }) => {
  const handleStartPlanning = () => {
    if (onNavigate) {
      onNavigate('atlas-route');
    }
  };

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Fes Travel Guide | Made For Morocco" 
         description="Luxury travel guide for Fes. Visit the oldest medina in the world, the tanneries, and experience authentic Moroccan culture." 
      />
      
      {/* Hero */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1553898439-93ac04cfe972?q=80&w=774&auto=format&fit=crop" 
              alt="Fes Medina" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
            <span className="text-gold font-display tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">The Imperial Soul</span>
            <h1 className="text-6xl md:text-8xl font-display text-cream drop-shadow-2xl mb-4 animate-fade-in-up">Fes</h1>
            <p className="font-serif text-xl md:text-2xl text-cream/90 italic animate-fade-in-up delay-100">"The world's largest living medieval city."</p>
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
                        To enter Fes el-Bali is to step back 1,000 years. It is the world's largest car-free urban zone, a UNESCO World Heritage site, and the spiritual capital of Morocco. The experience here is raw, authentic, and intense. Donkeys laden with goods weave through 9,000 alleys. The scent of cedar wood, spices, and leather permeates the air. It is a place of contrasts: chaotic yet serene, ancient yet chic.
                    </p>
                </section>

                {/* Visual Gallery */}
                <section>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 h-96">
                        {/* Large Image */}
                        <div className="col-span-2 md:col-span-2 row-span-2 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://media.tacdn.com/media/attractions-splice-spp-674x446/06/6f/32/45.jpg" 
                              alt="Tanneries" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-indigo/10 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        {/* Small Top */}
                        <div className="col-span-1 md:col-span-2 row-span-1 relative overflow-hidden rounded-sm group">
                            <img 
                              src="https://upload.wikimedia.org/wikipedia/commons/d/d5/University_karaouiyine_of_fes.jpg" 
                              alt="Al Quaraouiyine University" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Left */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://www.visitmorocco.com/sites/default/files/styles/thumbnail_events_slider/public/thumbnails/image/panorama-fes.jpg?itok=a__xZSSi" 
                              alt="Fes Panorama" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        {/* Small Bottom Right */}
                        <div className="col-span-1 relative overflow-hidden rounded-sm group">
                             <img 
                              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/2f/c5/24/medina-de-fes-vue-de.jpg?w=600&h=400&s=1" 
                              alt="Medina View" 
                              className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-indigo/40 mt-2 italic text-right font-serif">Scenes from Fes: Tanneries, Ancient Walls, and Cityscapes.</p>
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
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-gold"/> Spring (Apr - May)</h3>
                              <p className="text-sm text-indigo/70">The best time to visit. The weather is mild and perfect for walking the endless alleys of the Medina without overheating.</p>
                          </div>
                          <div>
                              <h3 className="font-bold text-indigo mb-2 flex items-center gap-2"><Sun size={16} className="text-terracotta"/> Autumn (Oct - Nov)</h3>
                              <p className="text-sm text-indigo/70">Very pleasant. Avoid summer if possible, as Fes sits in a bowl-shaped valley and becomes intensely hot.</p>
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
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Star size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Guide is Mandatory</span></div>
                            <p className="text-sm text-indigo/70">Fes is a labyrinth. Without a local guide, you will get lost. We provide expert historians to navigate the maze and explain the deep history.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><ShoppingBag size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Artisan Shopping</span></div>
                            <p className="text-sm text-indigo/70">This is the best city in Morocco for crafts. Leather, pottery, and brass. We take you to the workshops to buy directly from the masters.</p>
                        </div>
                        <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Info size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Conservative Dress</span></div>
                            <p className="text-sm text-indigo/70">Fes is more traditional and religious than Marrakech. Modest dress (covering shoulders and knees) is highly recommended and respectful.</p>
                        </div>
                         <div className="bg-indigo/5 p-6 rounded-sm border-l-2 border-gold hover:bg-indigo/10 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-indigo"><Camera size={18} className="text-gold" /><span className="font-bold text-sm uppercase tracking-widest">Sensory Overload</span></div>
                            <p className="text-sm text-indigo/70">Be prepared for strong smells (the tanneries), noise, and crowds. Your private Riad will be your sanctuary of peace.</p>
                        </div>
                    </div>
                </section>

                {/* Curated Experiences */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="text-gold" size={24} />
                        <h2 className="text-2xl font-display text-indigo">Imperial Moments</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://www.journalofnomads.com/wp-content/uploads/2019/02/P1000704-1-1024x768.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Tannery" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Private Tannery View</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">The Chouara Tanneries are iconic. We arrange private access to the best terraces for viewing the ancient dyeing vats without the pressure of aggressive salesmen.</p>
                            </div>
                        </div>
                        
                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTkjuZlubeaO3DYFWSGU8eAVrfY6Js0PAC6A&s" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="University" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Al Quaraouiyine</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Walk the perimeter of the oldest degree-granting university in the world, founded by a woman, Fatima al-Fihri, in 859 AD.</p>
                            </div>
                        </div>

                         <div className="group flex flex-col md:flex-row gap-6 items-start border border-indigo/10 p-6 rounded-sm hover:shadow-lg transition-all duration-300">
                             <div className="w-full md:w-48 h-32 overflow-hidden rounded-sm flex-shrink-0">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqqoGERjBPcW-rcP_wR-lV9MPLZ1SLGOGsHw&s" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Pottery" />
                             </div>
                            <div>
                                <h3 className="font-bold text-indigo text-lg mb-2">Pottery Workshop</h3>
                                <p className="text-sm text-indigo/70 leading-relaxed">Visit the famous Art Naji pottery works outside the walls to see how the intricate Zellij tiles are hand-cut and painted by masters.</p>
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
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Pastilla</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">The signature dish of Fes. A sweet and savory pigeon or chicken pie dusted with sugar and cinnamon.</p>
                        </li>
                        <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Khlii</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Preserved dried meat, often served with eggs for a hearty breakfast.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Nougat</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">The streets are filled with carts selling colorful, sweet nut nougats.</p>
                        </li>
                         <li className="bg-white p-4 shadow-sm border-l-4 border-gold group hover:bg-indigo hover:text-white transition-colors cursor-default">
                            <h4 className="font-bold text-indigo group-hover:text-gold transition-colors">Sfenj</h4>
                            <p className="text-xs text-indigo/60 group-hover:text-white/80 transition-colors">Moroccan doughnuts, deep fried and dipped in sugar or honey. A street food staple.</p>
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
                                <span className="uppercase tracking-widest text-xs font-bold">Ancient & Authentic</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Stay</span>
                                <span className="uppercase tracking-widest text-xs font-bold">Historic Riad</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Days Needed</span>
                                <span className="uppercase tracking-widest text-xs font-bold">2 - 3 Days</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="opacity-60 font-serif italic">Airport</span>
                                <span className="uppercase tracking-widest text-xs font-bold">FEZ (Saïss)</span>
                            </div>
                        </div>
                    </div>

                    {/* Areas */}
                    <div className="bg-white p-6 border border-indigo/5 shadow-lg">
                         <h3 className="font-display tracking-widest text-sm text-indigo mb-4 border-b border-indigo/10 pb-2">AREAS</h3>
                         <div className="space-y-4">
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Fes el-Bali</h4>
                                 <p className="text-xs text-indigo/60">The old walled city. 9000 alleys. The main attraction.</p>
                             </div>
                             <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Fes el-Jdid</h4>
                                 <p className="text-xs text-indigo/60">The "New" Fes (13th century). Home to the Royal Palace.</p>
                             </div>
                              <div className="group">
                                 <h4 className="font-bold text-indigo text-sm group-hover:text-gold transition-colors">Ville Nouvelle</h4>
                                 <p className="text-xs text-indigo/60">The modern French-built city. Trains, malls, and wide avenues.</p>
                             </div>
                         </div>
                    </div>

                    {/* Booking CTA */}
                     <div className="bg-white p-8 border-t-4 border-gold shadow-lg relative">
                        <h3 className="font-display text-2xl text-indigo mb-2">Visit Fes</h3>
                        <p className="text-sm text-indigo/70 mb-6 italic">"Let us guide you through the labyrinth."</p>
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