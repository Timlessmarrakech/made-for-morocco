import React, { useState } from 'react';
import { ArrowLeft, MapPin, Sparkles, Send, Phone, Calendar, Users } from 'lucide-react';
import { experiencesData } from './ExclusiveExperiences';
import { SEO } from './SEO';

interface ExperiencesPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({ onBack, onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(experiencesData.map(e => e.category)))];

  const filtered = filter === 'All' 
    ? experiencesData 
    : experiencesData.filter(e => e.category === filter);

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Exclusive Experiences | Bespoke Morocco Activities" 
         description="Discover the secret side of Morocco with our curated collection of exclusive activities. From desert expeditions to artisanal workshops." 
      />
      
      {/* Simplified Hero Header */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1542366172-ffed3bebb7db?q=80&w=1600&auto=format&fit=crop" 
              alt="Exclusive Experiences Morocco" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo/40 backdrop-blur-[1px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream/20"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20 animate-fade-in">
              <span className="text-gold font-display tracking-[0.4em] uppercase text-[10px] md:text-xs mb-4 block">The Private Collection</span>
              <h1 className="text-4xl md:text-7xl font-display text-white uppercase leading-tight drop-shadow-2xl">
                Exclusive <span className="italic font-serif text-gold lowercase">Experiences</span>
              </h1>
              <div className="w-16 h-[1px] bg-gold mx-auto mt-8"></div>
          </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-display text-[10px] tracking-widest uppercase transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-gold border-gold text-indigo' 
                  : 'bg-white border-indigo/10 text-indigo/60 hover:border-gold hover:text-indigo'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filtered.map((exp: any) => (
            <div 
              key={exp.id}
              className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-500 rounded-sm overflow-hidden flex flex-col border border-indigo/5"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  style={{ 
                    objectPosition: exp.position || 'center',
                    transform: exp.scale ? `scale(${exp.scale})` : undefined
                  }}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-indigo/90 backdrop-blur-sm px-3 py-1 text-[8px] font-display tracking-widest text-gold uppercase">
                   {exp.category}
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-lg font-display text-indigo mb-4 group-hover:text-gold transition-colors duration-300 leading-snug">
                  {exp.title}
                </h3>
                <p className="text-sm text-indigo/70 font-serif italic mb-6 flex-grow leading-relaxed">
                  {exp.description}
                </p>
                <div className="pt-6 border-t border-indigo/5 flex justify-between items-center">
                   <span className="text-[9px] font-display text-terracotta tracking-widest uppercase flex items-center gap-1">
                      <MapPin size={10} /> Bespoke Access
                   </span>
                   <button className="text-[9px] font-display text-indigo hover:text-gold tracking-widest uppercase border-b border-transparent hover:border-gold pb-1 transition-all">
                      Inquire
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Inquiry Section */}
        <div className="bg-indigo text-cream p-8 md:p-16 shadow-2xl rounded-sm border-t-8 border-gold relative overflow-hidden mb-20">
           <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none"></div>
           <div className="grid lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <span className="text-gold font-display tracking-[0.3em] text-[10px] uppercase mb-4 block">The Private Collection</span>
                <h2 className="text-3xl md:text-5xl font-display text-white mb-6 uppercase tracking-wider leading-tight">Access The <br/><span className="italic font-serif text-gold lowercase">Unreachable</span></h2>
                <p className="font-serif italic text-cream/70 text-lg mb-8 leading-relaxed">
                   "Our private collection of experiences is constantly evolving. If you have a specific vision that is not listed here, our concierge team will weave it into reality."
                </p>
                <div className="space-y-4">
                   <div className="flex items-center gap-4 text-sm text-gold">
                      <Phone size={18} /> <span>+212 615 931 039</span>
                   </div>
                   <div className="flex items-center gap-4 text-sm text-gold">
                      <Sparkles size={18} /> <span>100% Tailor-made access</span>
                   </div>
                </div>
              </div>
              
              <form className="space-y-4 bg-white/5 p-8 rounded-sm backdrop-blur-sm border border-white/10" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/60">Your Name</label>
                       <input type="text" className="w-full bg-indigo border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors" />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/60">Email</label>
                       <input type="email" className="w-full bg-indigo border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/60"><Users size={10} className="inline mr-1"/> Guests</label>
                       <input type="number" className="w-full bg-indigo border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors" />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/60"><Calendar size={10} className="inline mr-1"/> Date</label>
                       <input type="date" className="w-full bg-indigo border border-white/10 p-3 text-sm focus:outline-none focus:border-gold text-white/50 transition-colors" />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gold/60">Experience Interests</label>
                    <textarea className="w-full bg-indigo border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors h-24" placeholder="Tell us which experiences caught your eye..."></textarea>
                 </div>
                 <button className="w-full bg-gold text-indigo font-display tracking-[0.2em] py-4 hover:bg-white hover:text-indigo transition-all duration-300 flex items-center justify-center gap-2 shadow-lg mt-2 uppercase text-xs">
                    SEND ENQUIRY <Send size={14} />
                 </button>
              </form>
           </div>
        </div>

        <div className="text-center">
            <button 
              onClick={onBack}
              className="inline-flex items-center gap-2 text-gold font-display tracking-widest text-[10px] uppercase hover:text-indigo transition-colors"
            >
              <ArrowLeft size={14} /> Back to Kingdom
            </button>
        </div>
      </main>
    </div>
  );
};