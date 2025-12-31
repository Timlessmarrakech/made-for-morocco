import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "The Hendersons",
    location: "London, UK",
    tour: "Imperial Grandeur",
    text: "An odyssey that touched our souls. The private dinner in the Agafay dunes under a blanket of stars was a dream we never wanted to wake from. Every detail was handled with such grace.",
    rating: 5
  },
  {
    name: "Marc L.",
    location: "Paris, France",
    tour: "Custom Private Journey",
    text: "Professionalism at its peak. Made For Morocco opened doors that remain closed to the ordinary traveler. Meeting the master artisans in Fes was a profound cultural experience.",
    rating: 5
  },
  {
    name: "Sarah & James",
    location: "New York, USA",
    tour: "Sahara Whispers",
    text: "The perfect balance of luxury and adventure. Our children were enchanted by the camel trek, and we were enchanted by the seamless service. Truly bespoke in every sense of the word.",
    rating: 5
  }
];

export const Reviews: React.FC = () => {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const next = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
      setIsTransitioning(false);
    }, 400);
  };

  const prev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsTransitioning(false);
    }, 400);
  };

  useEffect(() => {
    const timer = setInterval(next, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-pattern-subtle opacity-5 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-display tracking-[0.4em] text-xs uppercase block mb-3">Client Chronicles</span>
          <h2 className="text-4xl md:text-5xl font-display text-indigo italic">Voices of the Kingdom</h2>
        </div>

        <div className="relative">
          {/* Centered Luxury Testimonial Card */}
          <div className="bg-white shadow-2xl rounded-sm p-10 md:p-20 text-center border border-gold/10 relative min-h-[400px] flex flex-col justify-center overflow-hidden">
            <Quote className="text-gold/5 absolute top-10 left-10 w-32 h-32 md:w-48 md:h-48 pointer-events-none" />
            
            <div className={`relative z-10 transition-all duration-700 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              <div className="flex justify-center gap-1 mb-10">
                {[...Array(testimonials[active].rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-gold" fill="currentColor" />
                ))}
              </div>

              <p className="text-2xl md:text-3xl font-serif text-indigo italic leading-relaxed mb-12 max-w-2xl mx-auto">
                "{testimonials[active].text}"
              </p>

              <div className="inline-block relative">
                <div className="w-12 h-[1px] bg-gold mx-auto mb-4"></div>
                <h4 className="font-display text-lg tracking-[0.2em] text-indigo uppercase">
                  {testimonials[active].name}
                </h4>
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-terracotta tracking-[0.2em] uppercase mt-1">
                  <span>{testimonials[active].location}</span>
                  <div className="w-1 h-1 bg-gold rounded-full"></div>
                  <span>{testimonials[active].tour}</span>
                </div>
              </div>
            </div>

            {/* Subtle corner accents */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/20"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/20"></div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-12">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full border border-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo hover:text-gold transition-all duration-500 shadow-sm bg-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="flex items-center gap-4">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-700 ${active === i ? 'w-12 bg-gold' : 'w-3 bg-indigo/10 hover:bg-indigo/20'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={next}
              className="w-14 h-14 rounded-full border border-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo hover:text-gold transition-all duration-500 shadow-sm bg-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};