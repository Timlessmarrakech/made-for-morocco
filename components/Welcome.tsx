import React from 'react';

export const Welcome: React.FC = () => {
  return (
    <section className="py-24 bg-cream border-t border-indigo/5">
       <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="text-center mb-10">
             <span className="text-gold font-display tracking-[0.2em] uppercase text-xs mb-3 block">Seamless Journey</span>
             <h3 className="text-4xl md:text-5xl font-display text-indigo">
                The Planning <span className="italic font-serif text-gold">Process</span>
             </h3>
          </div>

          {/* Descriptive Context - Now a single, focused paragraph */}
          <div className="max-w-4xl mx-auto text-center mb-20">
             <p className="font-serif italic text-lg md:text-xl text-indigo/80 leading-relaxed">
                "Every journey we curate is a singular expression of desire, meticulously woven into a living tapestry that honors Morocco’s authentic soul. By blending deep-rooted heritage with an uncompromising eye for detail—from private sunrise flights above the Atlas peaks to whispered luxury in remote kasbahs—we design a seamless atmosphere where your unique vision meets the unexpected heights of elevated travel."
             </p>
          </div>

          {/* Horizontal Steps Grid */}
          <div className="grid md:grid-cols-3 gap-8 relative">
             
             {/* Decorative Connecting Line (Desktop Only) */}
             <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent z-0"></div>

             {/* Step 01 */}
             <div className="relative z-10 text-center group">
                <div className="w-20 h-20 mx-auto bg-cream border border-gold/30 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-gold transition-colors duration-500">
                   <span className="font-display text-2xl text-gold group-hover:scale-110 transition-transform duration-300">01</span>
                </div>
                <h4 className="text-xl font-serif text-indigo mb-3">Curate</h4>
                <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto px-4">
                   Select a signature collection or request a fully bespoke itinerary tailored to your rhythm.
                </p>
             </div>

             {/* Step 02 */}
             <div className="relative z-10 text-center group">
                <div className="w-20 h-20 mx-auto bg-cream border border-gold/30 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-gold transition-colors duration-500">
                   <span className="font-display text-2xl text-gold group-hover:scale-110 transition-transform duration-300">02</span>
                </div>
                <h4 className="text-xl font-serif text-indigo mb-3">Refine</h4>
                <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto px-4">
                   Collaborate with us to perfect every detail. Secure your dates only when the vision matches yours.
                </p>
             </div>

             {/* Step 03 */}
             <div className="relative z-10 text-center group">
                <div className="w-20 h-20 mx-auto bg-cream border border-gold/30 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-gold transition-colors duration-500">
                   <span className="font-display text-2xl text-gold group-hover:scale-110 transition-transform duration-300">03</span>
                </div>
                <h4 className="text-xl font-serif text-indigo mb-3">Arrive</h4>
                <p className="text-indigo/60 text-sm leading-relaxed max-w-xs mx-auto px-4">
                   Land in Morocco with peace of mind. VIP transfers, private guides, and magical moments await.
                </p>
             </div>

          </div>
       </div>
    </section>
  );
};