import React, { useEffect } from 'react';
import { ArrowLeft, Heart, Globe, Shield, Star } from 'lucide-react';
import { SEO } from './SEO';

interface AboutUsPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onBack, onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="About Us | Made For Morocco" 
         description="Learn about the artisans behind Made For Morocco. We specialize in bespoke, luxury private tours tailored to your unique travel dreams." 
      />
      
      {/* Simplified Hero Section */}
      <header className="relative h-[40vh] flex items-center justify-center bg-indigo overflow-hidden">
          <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none"></div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-display text-white uppercase tracking-widest leading-tight">
              About <span className="text-gold italic font-serif lowercase">Us</span>
            </h1>
            <div className="w-16 h-[1px] bg-gold mx-auto mt-6"></div>
          </div>
      </header>

      {/* Main Content */}
      <main className="py-20 bg-cream relative z-10">
         <div className="max-w-7xl mx-auto px-6">
            
            {/* Agency Introduction */}
            <div className="max-w-4xl mx-auto text-center mb-24 space-y-8">
               <span className="text-terracotta font-display tracking-[0.3em] text-[10px] uppercase mb-4 block">The Atelier of Travel</span>
               
               <h2 className="text-3xl md:text-5xl font-display text-indigo leading-tight mb-8">
                  Architects of the <span className="italic font-serif text-gold">Extraordinary</span>
               </h2>

               <p className="text-indigo/80 text-xl leading-relaxed font-serif italic">
                  "Made For Morocco was born from a simple yet profound desire: to share the authentic magic of our kingdom without compromise."
               </p>
               
               <p className="text-indigo/70 text-lg leading-relaxed max-w-2xl mx-auto">
                  We believe that luxury is not just about thread counts and five-star ratings. True luxury is access. Access to the hidden door in the Medina, the private tea ceremony in the dunes, and the stories that only a local friend can tell.
               </p>

               <p className="text-indigo/70 text-lg leading-relaxed max-w-2xl mx-auto border-l-2 border-gold pl-6 text-left md:text-center md:border-l-0 md:pl-0">
                  Founded with decades of experience in bespoke Moroccan travel, our core belief remains unchanged: travel is about connection—to a place, its culture, and its people. We go beyond standard transport to create seamless journeys where our vehicles become your private sanctuary to experience the beauty of Morocco in absolute comfort.
               </p>
            </div>

            {/* Why Travel With Us - Simplified */}
            <div className="mb-24">
               <div className="text-center mb-16">
                  <span className="text-terracotta font-display tracking-[0.2em] text-[10px] uppercase block mb-3">Our Values</span>
                  <h3 className="text-3xl md:text-4xl font-display text-indigo uppercase tracking-widest">Why Travel With Us?</h3>
               </div>

               <div className="grid md:grid-cols-3 gap-12">
                  <div className="text-center space-y-4 p-6 bg-white shadow-lg border border-indigo/5 rounded-sm hover:translate-y-[-5px] transition-transform duration-300">
                     <div className="w-16 h-16 mx-auto border border-gold/30 rounded-full flex items-center justify-center text-gold">
                        <Heart size={24} strokeWidth={1.5} />
                     </div>
                     <h4 className="font-display text-sm text-indigo uppercase tracking-[0.2em]">Bespoke By Design</h4>
                     <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto">
                        No two travelers are alike. We craft every journey from scratch based on your passions.
                     </p>
                  </div>
                  <div className="text-center space-y-4 p-6 bg-white shadow-lg border border-indigo/5 rounded-sm hover:translate-y-[-5px] transition-transform duration-300">
                     <div className="w-16 h-16 mx-auto border border-gold/30 rounded-full flex items-center justify-center text-gold">
                        <Globe size={24} strokeWidth={1.5} />
                     </div>
                     <h4 className="font-display text-sm text-indigo uppercase tracking-[0.2em]">Local Heritage</h4>
                     <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto">
                        Our team is Moroccan-born. We know the hidden gems and the deep history of our land.
                     </p>
                  </div>
                  <div className="text-center space-y-4 p-6 bg-white shadow-lg border border-indigo/5 rounded-sm hover:translate-y-[-5px] transition-transform duration-300">
                     <div className="w-16 h-16 mx-auto border border-gold/30 rounded-full flex items-center justify-center text-gold">
                        <Shield size={24} strokeWidth={1.5} />
                     </div>
                     <h4 className="font-display text-sm text-indigo uppercase tracking-[0.2em]">Seamless Support</h4>
                     <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto">
                        From your first call to your flight home, we are with you 24/7 for peace of mind.
                     </p>
                  </div>
               </div>
            </div>

            {/* Final Quote */}
            <div className="text-center pt-20 border-t border-indigo/5">
               <Star className="text-gold mx-auto mb-6" size={32} strokeWidth={1} />
               <blockquote className="font-serif italic text-2xl md:text-3xl text-indigo/70 leading-tight max-w-3xl mx-auto mb-8">
                  "Morocco is a country that must be felt with the soul, not just seen with the eyes. Our mission is to help you feel it."
               </blockquote>
               <button onClick={onBack} className="flex items-center gap-2 text-gold font-display tracking-widest text-[10px] uppercase mx-auto hover:text-indigo transition-colors group">
                  <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Return Home
               </button>
            </div>

         </div>
      </main>
    </div>
  );
};