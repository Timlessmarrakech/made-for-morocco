import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Star, Clock, CheckCircle, Send, Bed, Utensils, Info } from 'lucide-react';
import { Footer } from './Footer';
import { Navigation } from './Navigation';

interface ImperialTourProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const ImperialTour: React.FC<ImperialTourProps> = ({ onBack, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'hotels' | 'details'>('itinerary');

  const itinerary = [
    {
      day: 1,
      title: "Arrival in Marrakech",
      desc: "Private VIP transfer from Menara Airport to your luxury Riad in the heart of the Medina. Welcome dinner at Le Jardin Secret.",
      highlight: "Sunset cocktails overlooking the Koutoubia Mosque.",
      image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 2,
      title: "Secrets of the Red City",
      desc: "Full-day guided exploration. Visit the Bahia Palace, the Saadian Tombs, and an exclusive after-hours tour of the Yves Saint Laurent Museum.",
      highlight: "Private perfume-making workshop in the Souk.",
      image: "https://images.unsplash.com/photo-1558258695-46eb1c7849c7?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 3,
      title: "The Road to Casablanca",
      desc: "Travel north to the coastal metropolis. Visit the magnificent Hassan II Mosque, one of the few mosques open to non-Muslims.",
      highlight: "Lunch at Rick's Café, recreating the cinema legend.",
      image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 4,
      title: "Imperial Rabat & Meknes",
      desc: "Explore the capital's Oudayas Kasbah and the unfinished Hassan Tower. Continue to Meknes to see the Bab Mansour gate.",
      highlight: "Wine tasting at a private vineyard in the Meknes region.",
      image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 5,
      title: "Fes: The Spiritual Heart",
      desc: "Dive into the world's largest car-free urban area. Visit the Al Quaraouiyine University and the Chouara Tanneries.",
      highlight: "Private pottery workshop with a master artisan.",
      image: "https://images.unsplash.com/photo-1553898439-93ac04cfe972?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 6,
      title: "Fes Culinary Journey",
      desc: "A relaxed morning followed by a 'Souk to Plate' cooking class. Learn the secrets of the perfect Tagine and Zaalouk.",
      highlight: "Dinner in a restored 14th-century palace.",
      image: "https://plus.unsplash.com/premium_photo-1661380905589-982d627c28d2?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 7,
      title: "Volubilis & The Return",
      desc: "Visit the Roman ruins of Volubilis with a private archaeologist guide before the scenic drive back to Marrakech or Casablanca for departure.",
      highlight: "Walking among preserved Roman mosaics.",
      image: "https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?q=80&w=800&auto=format&fit=crop"
    },
    {
      day: 8,
      title: "Departure",
      desc: "Private transfer to the airport. VIP fast-track assistance through customs.",
      highlight: "Bon voyage gifts from Made For Morocco.",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const hotels = [
    {
      city: "Marrakech",
      name: "The Oberoi",
      rating: 5,
      desc: "Nestled amongst twenty-eight acres of Mediterranean orchards with ancient olive groves.",
      img: "https://images.unsplash.com/photo-1560625699-756641885f81?q=80&w=800&auto=format&fit=crop"
    },
    {
      city: "Fes",
      name: "Riad Fes - Relais & Châteaux",
      rating: 5,
      desc: "Reflecting the deep history of the city with Andalusian architecture and panoramic views.",
      img: "https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-cream animate-fade-in font-sans">
      <Navigation onNavigate={onNavigate} filled={true} />
      
      {/* Hero Section - Parallax style */}
      <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mt-20 md:mt-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop" 
            alt="Imperial Grandeur" 
            className="w-full h-full object-cover attachment-fixed"
          />
          <div className="absolute inset-0 bg-indigo/50 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-10">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors mb-6 uppercase tracking-[0.2em] text-[10px] font-display border border-gold/30 px-4 py-2 bg-indigo/40 backdrop-blur-sm rounded-full"
          >
            <ArrowLeft size={12} /> Back to Collections
          </button>
          
          <h1 className="text-5xl md:text-8xl font-display text-cream drop-shadow-2xl mb-4">
            Imperial <span className="text-gold italic font-serif">Grandeur</span>
          </h1>
          <p className="font-serif text-lg md:text-2xl text-cream/90 italic max-w-2xl mx-auto leading-relaxed">
            "A royal passage through the dynasties, from the Red City to the Spiritual North."
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 -mt-20 relative z-20">
        
        {/* Intro Grid Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
           <div className="bg-white p-6 shadow-xl border-t-4 border-gold text-center">
              <Clock className="w-6 h-6 text-gold mx-auto mb-2" />
              <span className="block font-display text-indigo text-lg">8 DAYS</span>
              <span className="text-xs text-indigo/50 uppercase tracking-widest">Duration</span>
           </div>
           <div className="bg-white p-6 shadow-xl border-t-4 border-gold text-center">
              <MapPin className="w-6 h-6 text-gold mx-auto mb-2" />
              <span className="block font-display text-indigo text-lg">4 CITIES</span>
              <span className="text-xs text-indigo/50 uppercase tracking-widest">Route</span>
           </div>
           <div className="bg-white p-6 shadow-xl border-t-4 border-gold text-center">
              <Star className="w-6 h-6 text-gold mx-auto mb-2" />
              <span className="block font-display text-indigo text-lg">LUXURY</span>
              <span className="text-xs text-indigo/50 uppercase tracking-widest">Comfort</span>
           </div>
           <div className="bg-white p-6 shadow-xl border-t-4 border-gold text-center">
              <Calendar className="w-6 h-6 text-gold mx-auto mb-2" />
              <span className="block font-display text-indigo text-lg">OCT - MAY</span>
              <span className="text-xs text-indigo/50 uppercase tracking-widest">Best Time</span>
           </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN: Main Content */}
          <div className="lg:col-span-2">
            
            {/* Tabs Navigation */}
            <div className="flex border-b border-indigo/10 mb-10 sticky top-24 bg-cream/95 backdrop-blur z-30 pt-4">
               {[
                 { id: 'itinerary', label: 'Daily Itinerary' },
                 { id: 'hotels', label: 'Accommodations' },
                 { id: 'details', label: 'Inclusions' }
               ].map(tab => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id as any)}
                   className={`px-6 py-4 font-display tracking-widest text-sm transition-colors relative ${
                     activeTab === tab.id ? 'text-indigo' : 'text-indigo/40 hover:text-indigo/70'
                   }`}
                 >
                   {tab.label}
                   {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"></div>}
                 </button>
               ))}
            </div>

            {/* TAB CONTENT: ITINERARY */}
            {activeTab === 'itinerary' && (
              <div className="space-y-16 animate-fade-in">
                {itinerary.map((day, index) => (
                  <div key={day.day} className="group relative flex gap-8">
                    {/* Timeline Line */}
                    <div className="hidden md:block absolute left-[19px] top-10 bottom-[-64px] w-[2px] bg-indigo/10 group-last:hidden"></div>
                    
                    {/* Day Marker */}
                    <div className="flex-shrink-0">
                       <div className="w-10 h-10 rounded-full border-2 border-gold bg-cream flex items-center justify-center font-display text-indigo font-bold z-10 relative">
                         {day.day}
                       </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                       <div className="grid md:grid-cols-2 gap-6">
                          <div className={`space-y-3 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                             <h3 className="text-2xl font-serif text-indigo">{day.title}</h3>
                             <p className="text-indigo/70 leading-relaxed text-sm">{day.desc}</p>
                             <div className="flex items-start gap-2 text-xs bg-white p-3 shadow-sm border-l-2 border-terracotta mt-2">
                                <Star size={12} className="text-terracotta mt-0.5" />
                                <span className="text-indigo/80"><strong className="text-terracotta">Highlight:</strong> {day.highlight}</span>
                             </div>
                          </div>
                          
                          {/* Image */}
                          <div className={`relative h-48 md:h-full overflow-hidden rounded-sm shadow-md ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                             <img 
                               src={day.image} 
                               alt={day.title} 
                               className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                             />
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENT: HOTELS */}
            {activeTab === 'hotels' && (
              <div className="grid gap-8 animate-fade-in">
                 {hotels.map((hotel, idx) => (
                   <div key={idx} className="bg-white shadow-lg overflow-hidden flex flex-col md:flex-row group">
                      <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                        <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                      <div className="p-8 md:w-1/2 flex flex-col justify-center">
                        <span className="text-gold font-display tracking-widest text-xs uppercase mb-2">{hotel.city}</span>
                        <h3 className="text-2xl font-serif text-indigo mb-2">{hotel.name}</h3>
                        <div className="flex text-gold mb-4">
                           {[...Array(hotel.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                        </div>
                        <p className="text-indigo/60 text-sm leading-relaxed mb-6">{hotel.desc}</p>
                        <div className="flex gap-4 mt-auto">
                           <div className="flex items-center gap-2 text-xs text-indigo/70">
                              <Bed size={16} /> Suites
                           </div>
                           <div className="flex items-center gap-2 text-xs text-indigo/70">
                              <Utensils size={16} /> Fine Dining
                           </div>
                        </div>
                      </div>
                   </div>
                 ))}
              </div>
            )}

            {/* TAB CONTENT: DETAILS */}
            {activeTab === 'details' && (
               <div className="bg-white p-8 shadow-xl animate-fade-in border-t-4 border-indigo">
                  <h3 className="font-display text-xl text-indigo mb-6">Inclusions & Exclusions</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                     <div>
                        <h4 className="flex items-center gap-2 font-bold text-sm text-indigo mb-4 uppercase tracking-wider">
                           <CheckCircle size={16} className="text-gold" /> Included
                        </h4>
                        <ul className="space-y-3 text-sm text-indigo/70">
                           <li className="flex gap-2"><span className="text-gold">•</span> VIP Airport Arrival & Departure Service</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> 7 Nights Luxury Accommodation</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> Private Chauffeur & Luxury 4x4/Van</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> Official Historical Guides in all cities</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> All Entrance Fees & Monuments</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> Breakfast Daily + 3 Special Dinners</li>
                           <li className="flex gap-2"><span className="text-gold">•</span> Local SIM Card & 24/7 Support</li>
                        </ul>
                     </div>
                     <div>
                        <h4 className="flex items-center gap-2 font-bold text-sm text-indigo/50 mb-4 uppercase tracking-wider">
                           <Info size={16} /> Not Included
                        </h4>
                        <ul className="space-y-3 text-sm text-indigo/50">
                           <li className="flex gap-2"><span>-</span> International Flights</li>
                           <li className="flex gap-2"><span>-</span> Travel Insurance (Recommended)</li>
                           <li className="flex gap-2"><span>-</span> Personal Expenses & Tips</li>
                           <li className="flex gap-2"><span>-</span> Lunches & Drinks</li>
                        </ul>
                     </div>
                  </div>
               </div>
            )}

          </div>

          {/* RIGHT COLUMN: Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-indigo text-cream p-8 shadow-2xl rounded-sm">
               <div className="text-center mb-8 border-b border-white/10 pb-6">
                 <span className="text-gold font-display tracking-widest text-xs uppercase">Starting From</span>
                 <div className="text-4xl font-serif mt-2">$4,200 <span className="text-sm font-sans text-white/50">pp</span></div>
                 <p className="text-[10px] text-white/40 mt-2">*Based on double occupancy, low season</p>
               </div>

               <form className="space-y-5">
                 <h3 className="font-display text-lg mb-4 text-center">Request Proposal</h3>
                 
                 <div className="space-y-1">
                   <label className="text-[10px] uppercase tracking-widest text-gold/80">Full Name</label>
                   <input type="text" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors" />
                 </div>
                 
                 <div className="space-y-1">
                   <label className="text-[10px] uppercase tracking-widest text-gold/80">Email</label>
                   <input type="email" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors" />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/80">Travel Date</label>
                       <input type="date" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors text-white/70" />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] uppercase tracking-widest text-gold/80">Travelers</label>
                       <select className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-gold transition-colors text-white/70">
                         <option className="text-indigo">2 Guests</option>
                         <option className="text-indigo">4 Guests</option>
                         <option className="text-indigo">Group</option>
                       </select>
                    </div>
                 </div>

                 <button type="button" className="w-full bg-gold text-indigo font-display py-4 tracking-widest hover:bg-white hover:text-indigo transition-all duration-300 flex items-center justify-center gap-2 mt-4 shadow-lg">
                   INQUIRE NOW <Send size={16} />
                 </button>
               </form>
               
               <div className="mt-6 text-center">
                  <p className="text-xs text-white/30 italic font-serif">"No payment required to enquire. We customize every detail."</p>
               </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};