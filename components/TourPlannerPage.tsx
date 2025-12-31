
import React, { useState, useRef, useMemo } from 'react';
import { 
  ArrowLeft, ArrowRight, User, Mail, Phone, Users, 
  Calendar, Star, Sparkles, Send, CheckCircle, 
  Loader2, Heart, Plus
} from 'lucide-react';
import { experiencesData } from './ExclusiveExperiences';
import { SEO } from './SEO';

interface TourPlannerPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

// Custom SVG for a traditional Moroccan Woven Bag (Quffa)
const QuffaIcon = ({ className, size = 24 }: { className?: string, size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <path d="M7 8V6C7 4.34315 8.34315 3 10 3H14C15.6569 3 17 4.34315 17 6V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M4.5 8.5C4.5 8.22386 4.72386 8 5 8H19C19.2761 8 19.5 8.22386 19.5 8.5L21 20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20L4.5 8.5Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 12H21" stroke="currentColor" strokeWidth="1" strokeDasharray="1 2"/>
    <path d="M3.5 16H20.5" stroke="currentColor" strokeWidth="1" strokeDasharray="1 2"/>
    <circle cx="12" cy="14.5" r="1.5" fill="currentColor" fillOpacity="0.5"/>
  </svg>
);

export const TourPlannerPage: React.FC<TourPlannerPageProps> = ({ onBack, onNavigate }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [flyData, setFlyData] = useState<{ id: number; x: number; y: number; img: string } | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    passengers: 2,
    date: '',
    dateFlexible: false,
    selectedExperiences: [] as number[],
    accommodation: '5-star'
  });

  const categories = useMemo(() => ['All', ...new Set(experiencesData.map(e => e.category))], []);

  const filteredExperiences = useMemo(() => {
    if (activeFilter === 'All') return experiencesData;
    return experiencesData.filter(e => e.category === activeFilter);
  }, [activeFilter]);

  const totalSteps = 4;

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, totalSteps));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleExperience = (id: number, img: string, e: React.MouseEvent) => {
    const isSelected = formData.selectedExperiences.includes(id);
    
    if (!isSelected) {
      // Precise click coordinates for the start of the 'toss' animation
      setFlyData({ id, x: e.clientX, y: e.clientY, img });
      
      // Cleanup animation state
      setTimeout(() => setFlyData(null), 1000);
      
      setFormData(prev => ({
        ...prev,
        selectedExperiences: [...prev.selectedExperiences, id]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        selectedExperiences: prev.selectedExperiences.filter(expId => expId !== id)
      }));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setStep(5);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-12 animate-fade-in-up">
            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-display text-indigo mb-4 uppercase">The Conversation <br/><span className="italic font-serif text-gold lowercase">Begins</span></h2>
              <p className="font-serif italic text-indigo/60">Introduce yourself to the atelier.</p>
            </div>
            <div className="grid gap-6 max-w-md mx-auto">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input 
                  type="text" 
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-indigo/10 p-5 pl-12 focus:outline-none focus:border-gold transition-all shadow-sm font-sans"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white border border-indigo/10 p-5 pl-12 focus:outline-none focus:border-gold transition-all shadow-sm font-sans"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input 
                  type="tel" 
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white border border-indigo/10 p-5 pl-12 focus:outline-none focus:border-gold transition-all shadow-sm font-sans"
                />
              </div>
              <button 
                onClick={nextStep}
                disabled={!formData.name || !formData.email}
                className="w-full py-5 bg-indigo text-gold font-display tracking-[0.3em] text-[10px] uppercase hover:bg-gold hover:text-indigo transition-all duration-500 shadow-xl disabled:opacity-30 flex items-center justify-center gap-3"
              >
                Continue Your Journey <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-12 animate-fade-in-up">
            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-display text-indigo mb-4 uppercase">Defining the <br/><span className="italic font-serif text-gold lowercase">Logistics</span></h2>
              <p className="font-serif italic text-indigo/60">Who is traveling, and when shall you arrive?</p>
            </div>
            <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <label className="block font-display text-xs tracking-widest text-indigo/40 uppercase mb-4 flex items-center gap-2">
                  <Users size={14} className="text-gold" /> Number of Travelers
                </label>
                <div className="flex gap-4 flex-wrap">
                  {[1, 2, 3, 4, 5, '6+'].map(n => (
                    <button
                      key={n}
                      onClick={() => setFormData({...formData, passengers: typeof n === 'number' ? n : 6})}
                      className={`w-12 h-12 border flex items-center justify-center font-display transition-all ${formData.passengers === (typeof n === 'number' ? n : 6) ? 'bg-indigo text-gold border-indigo' : 'bg-white text-indigo border-indigo/10 hover:border-gold'}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <label className="block font-display text-xs tracking-widest text-indigo/40 uppercase mb-4 flex items-center gap-2">
                  <Calendar size={14} className="text-gold" /> Preferred Date
                </label>
                <input 
                  type="date" 
                  disabled={formData.dateFlexible}
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-white border border-indigo/10 p-4 focus:outline-none focus:border-gold transition-all shadow-sm disabled:opacity-30"
                />
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={formData.dateFlexible}
                    onChange={e => setFormData({...formData, dateFlexible: e.target.checked})}
                    className="w-5 h-5 accent-gold border-indigo/20"
                  />
                  <span className="text-sm font-serif italic text-indigo/60 group-hover:text-indigo">Dates are not yet decided</span>
                </label>
              </div>
            </div>
            <div className="max-w-md mx-auto pt-6 flex gap-4">
              <button onClick={prevStep} className="flex-1 py-5 border border-indigo/20 text-indigo font-display text-[10px] tracking-widest uppercase hover:bg-indigo/5 transition-all">Back</button>
              <button onClick={nextStep} className="flex-1 py-5 bg-indigo text-gold font-display text-[10px] tracking-widest uppercase hover:bg-gold hover:text-indigo transition-all shadow-xl">Next Step</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-12 animate-fade-in-up pb-20">
            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-display text-indigo mb-4 uppercase">Expression of <br/><span className="italic font-serif text-gold lowercase">Desire</span></h2>
              <p className="font-serif italic text-indigo/60 max-w-2xl mx-auto">
                Select the inspirations that speak to your soul. These help our specialists weave your unique narrative.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="sticky top-20 md:top-24 z-40 flex flex-wrap justify-center gap-3 py-6 bg-cream/95 backdrop-blur-md border-y border-indigo/5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2 text-[10px] font-display tracking-widest uppercase border transition-all duration-500 rounded-full ${activeFilter === cat ? 'bg-indigo text-gold border-indigo shadow-lg scale-105' : 'bg-white text-indigo/60 border-indigo/10 hover:border-gold hover:text-indigo'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            {/* Elegant Circular Token Display */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 max-w-6xl mx-auto px-4 md:px-12">
              {filteredExperiences.map((exp) => {
                const isSelected = formData.selectedExperiences.includes(exp.id);
                return (
                  <div 
                    key={exp.id}
                    onClick={(e) => toggleExperience(exp.id, exp.image, e)}
                    className="group cursor-pointer flex flex-col items-center text-center space-y-6"
                  >
                    {/* The Circular Token */}
                    <div className={`relative w-32 h-32 md:w-44 md:h-44 rounded-full p-1 transition-all duration-700 ${isSelected ? 'bg-gold rotate-[360deg] shadow-[0_0_30px_rgba(169,143,79,0.4)]' : 'bg-indigo/5 group-hover:bg-gold/40'}`}>
                      <div className="w-full h-full rounded-full overflow-hidden border-2 border-white shadow-inner relative">
                        <img 
                          src={exp.image} 
                          alt={exp.title} 
                          className={`w-full h-full object-cover transition-all duration-1000 ${isSelected ? 'scale-110 grayscale-0' : 'grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110'}`} 
                        />
                        {/* Selection Overlay */}
                        <div className={`absolute inset-0 bg-indigo/40 flex items-center justify-center transition-opacity duration-500 ${isSelected ? 'opacity-100' : 'opacity-0'}`}>
                           <CheckCircle size={32} className="text-gold" />
                        </div>
                      </div>
                      
                      {/* Decorative Pulse Ring */}
                      {isSelected && (
                         <div className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-20 pointer-events-none"></div>
                      )}
                    </div>
                    
                    {/* Token Text */}
                    <div className="space-y-2">
                      <span className={`block text-[8px] font-display tracking-[0.3em] uppercase transition-colors duration-500 ${isSelected ? 'text-gold font-bold' : 'text-terracotta/60'}`}>{exp.category}</span>
                      <h3 className={`text-[11px] md:text-[13px] font-display leading-tight uppercase transition-all duration-500 max-w-[160px] mx-auto ${isSelected ? 'text-indigo scale-105' : 'text-indigo/70 group-hover:text-gold'}`}>
                        {exp.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation - Integrated into flow */}
            <div className="max-w-xl mx-auto pt-20 flex gap-6 px-4">
               <button onClick={prevStep} className="flex-1 py-5 border border-indigo/20 bg-white text-indigo font-display text-[10px] tracking-widest uppercase hover:bg-gold hover:text-indigo transition-all rounded-sm">Back</button>
               <button 
                  onClick={nextStep}
                  className="flex-[2] py-5 bg-indigo text-gold font-display text-[11px] tracking-[0.3em] uppercase shadow-2xl hover:bg-gold hover:text-indigo transition-all duration-700 rounded-sm"
               >
                  Continue to Accommodation
               </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-12 animate-fade-in-up">
            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-display text-indigo mb-4 uppercase">Choose Your <br/><span className="italic font-serif text-gold lowercase">Sanctuary</span></h2>
              <p className="font-serif italic text-indigo/60">Preferred standard of Moroccan hospitality.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto pb-10">
               {[
                 { id: '3-star', title: 'Authentic', desc: 'Hand-picked boutique Riads and charming guest houses with local soul.', img: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=400' },
                 { id: '4-star', title: 'Superior', desc: 'Luxury riads with pools, spas, and exceptional personalized service.', img: 'https://images.unsplash.com/photo-1560625699-756641885f81?q=80&w=400' },
                 { id: '5-star', title: 'Ultra-Luxury', desc: 'The absolute peak of hospitality. Royal Mansour, The Oberoi, or La Mamounia standard.', img: 'https://images.unsplash.com/photo-1512418490979-92798ccc13a0?q=80&w=400' }
               ].map((opt) => (
                 <div 
                   key={opt.id}
                   onClick={() => setFormData({...formData, accommodation: opt.id})}
                   className={`cursor-pointer group relative overflow-hidden p-1 rounded-sm transition-all duration-500 ${formData.accommodation === opt.id ? 'bg-gold shadow-2xl' : 'bg-transparent hover:bg-gold/10'}`}
                 >
                    <div className="bg-white h-full relative overflow-hidden">
                       <div className="h-48 overflow-hidden">
                         <img src={opt.img} alt={opt.title} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-[2000ms]" />
                       </div>
                       <div className="p-6 text-center">
                          <h3 className="font-display text-indigo tracking-widest text-sm uppercase mb-2">{opt.title}</h3>
                          <p className="text-[11px] text-indigo/50 font-serif italic mb-4">{opt.desc}</p>
                          <div className={`w-6 h-6 rounded-full border border-indigo/10 mx-auto flex items-center justify-center transition-colors ${formData.accommodation === opt.id ? 'bg-gold border-gold text-indigo' : 'group-hover:border-gold'}`}>
                             {formData.accommodation === opt.id && <CheckCircle size={14} />}
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>

            <div className="max-w-md mx-auto pt-6 space-y-4">
              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className="w-full py-6 bg-indigo text-gold font-display text-[11px] tracking-[0.4em] uppercase hover:bg-gold hover:text-indigo transition-all shadow-xl flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <>Design My Odyssey <Send size={14} /></>}
              </button>
              <button onClick={prevStep} className="w-full py-3 text-indigo/40 font-display text-[10px] tracking-widest uppercase hover:text-gold transition-all">Previous: Experiences</button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="text-center space-y-8 animate-fade-in-up max-w-2xl mx-auto py-20">
             <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold mb-8">
                <Sparkles size={48} strokeWidth={1} className="animate-pulse" />
             </div>
             <h2 className="text-4xl md:text-6xl font-display text-indigo leading-tight">Inscribed in <br/><span className="italic font-serif text-gold lowercase">History</span></h2>
             <p className="font-serif italic text-xl text-indigo/70 leading-relaxed">
                "Shukran, {formData.name.split(' ')[0]}. Your vision has been received by our atelier. A senior travel specialist will begin weaving your preliminary itinerary within the next 24 hours."
             </p>
             <div className="pt-12">
                <button 
                  onClick={onBack}
                  className="px-12 py-5 border border-indigo text-indigo font-display text-[10px] tracking-widest uppercase hover:bg-indigo hover:text-gold transition-all duration-500"
                >
                  Return to Kingdom
                </button>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-cream min-h-screen pt-32 pb-20 relative overflow-x-hidden">
      <SEO 
        title="Custom Morocco Tour Planner | Private Itinerary Designer" 
        description="Design your bespoke Morocco tour. Use our interactive planner to select exclusive experiences, choose luxury accommodation, and plan your dream private trip." 
      />
      
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-pattern-subtle"></div>
      
      {/* Enhanced Toss Animation Overlay - Circular Mirror of Selection */}
      {flyData && (
        <div 
           className="fixed z-[500] pointer-events-none animate-toss"
           style={{ 
             left: flyData.x - 40, // Center on mouse click
             top: flyData.y - 40,
             '--target-x': `${window.innerWidth - 120 - flyData.x}px`,
             '--target-y': `${window.innerHeight - 120 - flyData.y}px`
           } as any}
        >
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-gold overflow-hidden shadow-2xl bg-white scale-110">
            <img src={flyData.img} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gold/20 animate-pulse"></div>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-6 mb-16 relative">
         <div className="h-[2px] w-full bg-indigo/5 relative">
            <div 
              className="absolute top-0 left-0 h-full bg-gold transition-all duration-1000"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
         </div>
         <div className="flex justify-between mt-4">
            {[1, 2, 3, 4].map(s => (
               <div key={s} className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full mb-2 transition-colors duration-500 ${step >= s ? 'bg-gold shadow-[0_0_10px_rgba(169,143,79,0.5)]' : 'bg-indigo/10'}`}></div>
                  <span className={`text-[8px] font-display tracking-widest uppercase transition-colors duration-500 ${step >= s ? 'text-indigo' : 'text-indigo/20'}`}>Step 0{s}</span>
               </div>
            ))}
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {renderStep()}
      </div>

      {/* The "Marrakech Tote Bag" - Collection Indicator */}
      <div 
        className={`fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[250] transition-all duration-1000 transform-gpu ${formData.selectedExperiences.length > 0 ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-32 opacity-0 scale-50'}`}
      >
         <div className={`relative bg-indigo p-5 md:p-8 rounded-sm border border-gold/40 shadow-[0_20px_50px_rgba(0,0,0,0.3)] group ${flyData ? 'animate-bag-bounce' : ''}`}>
            {/* Woven Pattern Effect Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/woven.png')]"></div>
            
            <div className="relative flex items-center gap-5">
               {/* Traditional Tote Bag Icon */}
               <div className="w-14 h-14 md:w-20 md:h-20 bg-gold/10 rounded-sm flex items-center justify-center text-gold border border-gold/20 group-hover:bg-gold group-hover:text-indigo transition-all duration-700">
                  <QuffaIcon size={40} className={flyData ? 'animate-wiggle' : ''} />
               </div>
               <div className="hidden md:block">
                  <h4 className="text-white font-display text-[10px] tracking-[0.3em] uppercase leading-none mb-2">Journey Desires</h4>
                  <p className="text-gold font-serif italic text-sm">{formData.selectedExperiences.length} Inspirations Saved</p>
               </div>
            </div>
            
            {/* Counter Badge */}
            <div className="absolute -top-3 -left-3 w-10 h-10 md:w-12 md:h-12 bg-terracotta rounded-full flex items-center justify-center text-white font-display text-sm border-2 border-indigo shadow-2xl group-hover:scale-125 transition-transform duration-500">
               {formData.selectedExperiences.length}
            </div>
            
            {/* Tassel Decorations */}
            <div className="absolute -bottom-6 right-6 w-1.5 h-10 bg-gold/40 blur-[1px] hidden md:block rounded-full"></div>
            <div className="absolute -bottom-5 right-8 w-1.5 h-6 bg-gold/30 blur-[1px] hidden md:block rounded-full"></div>
         </div>
      </div>

      <style>{`
        @keyframes toss {
          0% { 
            transform: translate(0, 0) rotate(0deg) scale(1); 
            opacity: 1; 
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          }
          30% { 
            transform: translate(calc(var(--target-x) * 0.3), calc(var(--target-y) * 0.3 - 250px)) rotate(180deg) scale(1.4); 
            opacity: 1;
          }
          70% { 
            transform: translate(calc(var(--target-x) * 0.8), calc(var(--target-y) * 0.8 - 100px)) rotate(540deg) scale(0.6); 
            opacity: 0.9;
          }
          100% { 
            transform: translate(var(--target-x), var(--target-y)) rotate(1080deg) scale(0.1); 
            opacity: 0; 
          }
        }
        .animate-toss {
          animation: toss 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards;
        }
        @keyframes bag-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          20% { transform: translateY(15px) scale(1.1, 0.85); }
          50% { transform: translateY(-25px) scale(0.9, 1.15); box-shadow: 0 40px 80px rgba(169, 143, 79, 0.3); }
          80% { transform: translateY(10px) scale(1.05, 0.95); }
        }
        .animate-bag-bounce {
          animation: bag-bounce 1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg) scale(1.1); }
          75% { transform: rotate(15deg) scale(1.1); }
        }
        .animate-wiggle {
          animation: wiggle 0.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
