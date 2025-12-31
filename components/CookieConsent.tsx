import React, { useState, useEffect } from 'react';
import { Shield, X } from 'lucide-react';

interface CookieConsentProps {
  onNavigate: (page: string) => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('mfm_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('mfm_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[110] w-[calc(100%-3rem)] md:w-96 animate-fade-in-up">
      <div className="bg-indigo/95 backdrop-blur-md border border-gold/30 p-6 shadow-2xl rounded-sm relative overflow-hidden group">
        {/* Decorative corner */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/20"></div>
        
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold">
            <Shield size={20} strokeWidth={1.5} />
          </div>
          
          <div className="flex-1">
            <h4 className="font-display text-xs tracking-widest text-gold mb-2 uppercase">Cookie Preference</h4>
            <p className="text-[11px] leading-relaxed text-cream/80 font-sans mb-4">
              We use cookies to enhance your journey and analyze our traffic. By clicking "Accept", you consent to our use of cookies. Explore our{' '}
              <button 
                onClick={() => onNavigate('privacy-policy')}
                className="text-gold underline hover:text-white transition-colors"
              >
                Privacy Policy
              </button> for details.
            </p>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={handleAccept}
                className="flex-1 py-2 bg-gold text-indigo font-display text-[10px] tracking-[0.2em] hover:bg-white transition-all duration-300 uppercase shadow-lg"
              >
                Accept All
              </button>
              <button 
                onClick={() => setIsVisible(false)}
                className="text-[10px] font-display tracking-widest text-cream/40 hover:text-gold transition-colors uppercase"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
        
        {/* Subtle pattern background */}
        <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none -z-10"></div>
      </div>
    </div>
  );
};