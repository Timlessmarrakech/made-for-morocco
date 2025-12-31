
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Welcome } from './components/Welcome';
import { Destinations } from './components/Destinations';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { Collections } from './components/Collections';
import { Inspiration } from './components/Inspiration';
import { ImperialGrandeurPage } from './components/ImperialGrandeurPage';
import { SaharaWhispersPage } from './components/SaharaWhispersPage';
import { AtlanticRhythmsPage } from './components/AtlanticRhythmsPage';
import { TourPlannerPage } from './components/TourPlannerPage';
import { MarrakechPage } from './components/MarrakechPage';
import { MerzougaPage } from './components/MerzougaPage';
import { ChefchaouenPage } from './components/ChefchaouenPage';
import { FesPage } from './components/FesPage';
import { ToursPage } from './components/ToursPage';
import { DestinationsPage } from './components/DestinationsPage';
import { AboutUsPage } from './components/AboutUsPage';
import { MemoriesPage } from './components/MemoriesPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { FAQPage } from './components/FAQPage';
import TravelGuidePage from './components/TravelGuidePage';
import { ExperiencesPage } from './components/ExperiencesPage';
import { ExclusiveExperiences } from './components/ExclusiveExperiences';
import { CookieConsent } from './components/CookieConsent';
import { MessageCircle } from 'lucide-react';

function App() {
  const [page, setPage] = useState('home');

  const goHome = () => {
    setPage('home');
    window.scrollTo(0, 0);
  };
  
  const handleNavigate = (newPage: string) => {
    setPage(newPage);
    if (newPage !== 'gallery') {
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    if (page === 'gallery-section') {
      setTimeout(() => {
        const element = document.getElementById('gallery');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [page]);

  const handleWhatsAppChat = () => {
    window.open('https://wa.me/212615931039', '_blank');
  };

  const renderContent = () => {
    if (page === 'tours') return <ToursPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'destinations') return <DestinationsPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'about') return <AboutUsPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'memories') return <MemoriesPage onBack={goHome} />;
    if (page === 'faq') return <FAQPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'travel-guide') return <TravelGuidePage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'privacy-policy') return <PrivacyPolicyPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'exclusive-activities') return <ExperiencesPage onBack={goHome} onNavigate={handleNavigate} />;

    // Collection Pages
    if (page === 'imperial-grandeur') return <ImperialGrandeurPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'family-tour') return <SaharaWhispersPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'atlantic-rhythms') return <AtlanticRhythmsPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'atlas-route') return <TourPlannerPage onBack={goHome} onNavigate={handleNavigate} />;

    // Destination Pages
    if (page === 'marrakech') return <MarrakechPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'merzouga') return <MerzougaPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'chefchaouen') return <ChefchaouenPage onBack={goHome} onNavigate={handleNavigate} />;
    if (page === 'fes') return <FesPage onBack={goHome} onNavigate={handleNavigate} />;

    return (
      <div className="animate-fade-in">
        <Hero onNavigate={handleNavigate} />
        <Welcome />
        <Inspiration />
        <Collections onNavigate={handleNavigate} />
        <ExclusiveExperiences onNavigate={handleNavigate} />
        <Destinations onNavigate={handleNavigate} />
        <Reviews />
        <Gallery />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden w-full scroll-smooth">
      <Navigation onNavigate={handleNavigate} filled={page !== 'home'} />
      
      <main>
        {renderContent()}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CookieConsent onNavigate={handleNavigate} />

      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100] group">
          <button 
            onClick={handleWhatsAppChat}
            className="relative w-16 h-16 md:w-20 md:h-20 bg-indigo rounded-full shadow-[0_20px_50px_rgba(46,41,78,0.5)] flex items-center justify-center border border-gold/40 transition-all duration-500 active:scale-90 group-hover:shadow-[0_25px_60px_rgba(169,143,79,0.3)] group-hover:border-gold"
            aria-label="Chat on WhatsApp"
          >
             <div className="absolute inset-[-4px] rounded-full border border-gold/20 scale-100 group-hover:scale-105 group-hover:rotate-180 transition-all duration-1000"></div>
             <div className="absolute inset-[-8px] rounded-full border border-dashed border-gold/10 scale-100 group-hover:scale-110 group-hover:-rotate-180 transition-all duration-1000"></div>
             <div className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/5 blur-xl transition-all duration-500"></div>
             <div className="relative text-gold group-hover:scale-110 transition-transform duration-500 flex flex-col items-center">
               <MessageCircle size={28} strokeWidth={1.2} className="md:w-9 md:h-9" />
             </div>
             <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-terracotta rounded-full border-2 border-indigo animate-pulse"></div>
          </button>
      </div>
    </div>
  );
}

export default App;
