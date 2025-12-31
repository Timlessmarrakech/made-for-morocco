
import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onNavigate?: (page: string) => void;
  filled?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ onNavigate, filled = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Threshold for when the nav becomes "compact"
      setScrolled(window.scrollY > 40);
    };

    if (!filled) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    } else {
      setScrolled(true);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filled]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLogoClick = () => {
    setIsOpen(false);
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
    setIsOpen(false);
  };

  const handleInquireClick = () => {
    if (onNavigate) {
      onNavigate('atlas-route');
    }
    setIsOpen(false);
  };

  // Logic update: Ensure header state stays consistent even when menu is open
  const isCompactState = scrolled || filled || isOpen;

  // IMPORTANT: Removed 'transform-gpu' from nav container as it creates a new containing block
  // which breaks the fixed positioning of the full-screen overlay if nested inside.
  const navClasses = `fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
    isCompactState
      ? 'bg-cream/95 backdrop-blur-md py-3 border-gold/10 shadow-sm' 
      : 'bg-transparent py-6 border-transparent'
  }`;

  return (
    <>
      <nav className={navClasses}>
        <div className="max-w-7xl mx-auto px-6 relative flex items-center justify-between">
          
          {/* Left Links (Desktop) */}
          <div className="hidden md:flex space-x-12 flex-1 justify-start">
            <a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="text-indigo hover:text-terracotta transition-colors duration-300 font-serif italic text-lg">About Us</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'tours')} className="text-indigo hover:text-terracotta transition-colors duration-300 font-serif italic text-lg">Tours</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'exclusive-activities')} className="text-indigo hover:text-terracotta transition-colors duration-300 font-serif italic text-lg">Experiences</a>
          </div>

          {/* Center Logo - High Z-index to stay above overlay */}
          <div 
            className="flex-shrink-0 mx-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 cursor-pointer origin-center relative z-[101]" 
            onClick={handleLogoClick}
            style={{ transform: isCompactState ? 'scale(0.85)' : 'scale(1)' }}
          >
             <Logo dark={true} className="h-auto w-auto" />
          </div>

          {/* Right Links (Desktop) */}
          <div className="hidden md:flex space-x-12 flex-1 justify-end items-center">
            <a href="#destinations" onClick={(e) => handleLinkClick(e, 'destinations')} className="text-indigo hover:text-terracotta transition-colors duration-300 font-serif italic text-lg">Destinations</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'memories')} className="text-indigo hover:text-terracotta transition-colors duration-300 font-serif italic text-lg">Gallery</a>
            <button 
              onClick={handleInquireClick}
              className="px-6 py-2 border border-indigo text-indigo hover:bg-indigo hover:text-gold transition-all duration-500 rounded-sm font-display text-sm tracking-widest"
            >
              INQUIRE
            </button>
          </div>

          {/* Mobile Menu Button - High Z-Index to stay above overlay */}
          <button 
            className="md:hidden text-indigo p-2 focus:outline-none transition-transform duration-300 relative z-[101]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Separate from Nav structure to ensure full screen coverage */}
      {/* Updated background to bg-cream/90 for better visibility while keeping transparency for blur */}
      <div 
        className={`fixed inset-0 bg-cream/90 backdrop-blur-xl z-[90] flex flex-col items-center justify-start pt-32 pb-10 space-y-8 md:hidden overflow-y-auto transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
          <a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="text-3xl font-serif text-indigo hover:text-gold transition-colors">About Us</a>
          <a href="#" onClick={(e) => handleLinkClick(e, 'tours')} className="text-3xl font-serif text-indigo hover:text-gold transition-colors">Tours</a>
          <a href="#" onClick={(e) => handleLinkClick(e, 'exclusive-activities')} className="text-3xl font-serif text-indigo hover:text-gold transition-colors">Experiences</a>
          <a href="#destinations" onClick={(e) => handleLinkClick(e, 'destinations')} className="text-3xl font-serif text-indigo hover:text-gold transition-colors">Destinations</a>
          <a href="#" onClick={(e) => handleLinkClick(e, 'memories')} className="text-3xl font-serif text-indigo hover:text-gold transition-colors">Gallery</a>
          <button 
            onClick={handleInquireClick}
            className="mt-8 px-10 py-4 bg-indigo text-gold font-display text-xl shadow-xl tracking-widest"
          >
            INQUIRE NOW
          </button>
      </div>
    </>
  );
};
