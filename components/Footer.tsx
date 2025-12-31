// Fixed malformed import statement
import React, { useState } from 'react';
import { Logo } from './Logo';
import { Instagram, Facebook, Mail, Send, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, page: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-indigo text-cream pb-12 relative overflow-hidden">
       {/* Subtle noise/texture overlay for premium feel */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
       
       {/* Full Width Newsletter Subscription Section */}
       <div className="w-full mb-24 text-center relative overflow-hidden group border-y border-gold/20">
          {/* Background Image Layer: Full Bleed */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop')",
            }}
          ></div>
          
          {/* Branded Tint Overlay */}
          <div className="absolute inset-0 bg-indigo/75 backdrop-blur-[1px] z-[1]"></div>

          <div className="relative z-10 py-16 md:py-24 px-6">
            <h4 className="font-display text-gold tracking-[0.4em] text-[10px] mb-4 uppercase">Inscribed in History</h4>
            <h3 className="text-3xl md:text-5xl font-display mb-6 tracking-wide text-white">Join Our Inner Circle</h3>
            <p className="text-cream/90 text-sm md:text-lg mb-10 max-w-xl mx-auto font-serif italic">
              Receive curated travel inspirations, exclusive seasonal offers, and keys to the Kingdom's best-kept secrets.
            </p>
            
            {subscribed ? (
              <div className="flex items-center justify-center gap-3 text-gold animate-fade-in py-6 max-w-md mx-auto bg-white/5 rounded-sm border border-gold/20">
                <CheckCircle2 size={24} />
                <span className="font-display tracking-[0.3em] text-xs uppercase">Welcome to the Atelier</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-0 max-w-xl mx-auto shadow-2xl">
                 <input 
                   type="email" 
                   required
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="Your Email Address"
                   className="flex-grow bg-white/10 border border-gold/20 px-6 py-5 text-sm text-cream placeholder:text-white/40 focus:outline-none focus:bg-white/20 focus:border-gold transition-all font-sans backdrop-blur-md"
                 />
                 <button 
                   type="submit"
                   className="px-12 py-5 bg-gold text-indigo font-display text-[11px] tracking-[0.2em] hover:bg-white transition-all duration-500 uppercase flex items-center justify-center gap-3 group/btn"
                 >
                   Subscribe <Send size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                 </button>
              </form>
            )}
            <p className="text-[9px] text-white/40 mt-8 tracking-[0.2em] uppercase font-display italic">Bespoke updates • No spam • Unsubscribe anytime</p>
          </div>
       </div>

       {/* Bottom Section: Navigation & Contact Grid */}
       <div className="max-w-7xl mx-auto px-6 relative z-10">
         
         {/* Footer Logo */}
         <div className="flex justify-center mb-16">
            <Logo dark={false} className="h-16 md:h-24" />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-white/10 pt-16">
            <div className="text-center md:text-left space-y-6">
              <h4 className="font-display text-gold tracking-[0.4em] text-[10px] uppercase">CONTACT</h4>
              <div className="space-y-4">
                <p className="font-serif italic text-lg hover:text-gold transition-colors cursor-pointer text-cream/80 leading-none">hello@madeformorocco.com</p>
                <p className="font-serif italic text-lg hover:text-gold transition-colors cursor-pointer text-cream/80 leading-none">+212 615 931 039</p>
                <div className="pt-2">
                  <p className="font-display text-[9px] opacity-30 uppercase tracking-[0.3em] mb-1">Headquarters</p>
                  <p className="font-sans text-xs opacity-60 uppercase tracking-widest">Marrakech, Kingdom of Morocco</p>
                </div>
              </div>
            </div>

            <div className="text-center space-y-8">
               <h4 className="font-display text-gold tracking-[0.4em] text-[10px] uppercase">EXPLORE</h4>
               <ul className="space-y-4 text-[11px] text-white font-display tracking-[0.3em] uppercase">
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'tours')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">COLLECTIONS</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'destinations')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">DESTINATIONS</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'exclusive-activities')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">EXPERIENCES</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'memories')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">GALLERY</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'travel-guide')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">TRAVEL GUIDE</a></li>
                 <li><a href="#" onClick={(e) => handleLinkClick(e, 'faq')} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">FAQ</a></li>
               </ul>
            </div>

            <div className="text-center md:text-right space-y-8">
              <h4 className="font-display text-gold tracking-[0.4em] text-[10px] uppercase">SOCIAL</h4>
              <div className="flex justify-center md:justify-end gap-10">
                 <a href="#" className="text-cream/30 hover:text-gold transform hover:scale-110 transition-all duration-300" aria-label="Instagram"><Instagram strokeWidth={1} size={24} /></a>
                 <a href="#" className="text-cream/30 hover:text-gold transform hover:scale-110 transition-all duration-300" aria-label="Facebook"><Facebook strokeWidth={1} size={24} /></a>
                 <a href="#" className="text-cream/30 hover:text-gold transform hover:scale-110 transition-all duration-300" aria-label="Email Us"><Mail strokeWidth={1} size={24} /></a>
              </div>
              <div className="pt-4 hidden md:block">
                 <p className="font-serif italic text-[11px] text-cream/20 tracking-wider">Tag your journey #MadeForMorocco</p>
              </div>
            </div>
         </div>
         
         <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] opacity-20 font-display tracking-[0.3em] uppercase">
           <span>© {new Date().getFullYear()} MADE FOR MOROCCO. ALL RIGHTS RESERVED.</span>
           <div className="flex gap-8">
             <span className="cursor-pointer hover:text-gold transition-colors" onClick={(e) => handleLinkClick(e, 'privacy-policy')}>Privacy Policy</span>
             <span className="cursor-pointer hover:text-gold transition-colors">Terms of Service</span>
           </div>
         </div>
       </div>
    </footer>
  );
};
