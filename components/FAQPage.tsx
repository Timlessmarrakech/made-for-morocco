import React, { useState } from 'react';
import { 
  ArrowLeft, ChevronDown, ChevronUp, HelpCircle, MessageSquare, 
  FileText, Wallet, Smartphone, Shirt, Languages, Zap, Droplets, 
  PlusSquare, Utensils, CreditCard, Info
} from 'lucide-react';
import { SEO } from './SEO';

interface FAQPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

interface FAQItem {
  question: string;
  icon: React.ReactNode;
  answer: React.ReactNode;
}

interface FAQSection {
  category: string;
  items: FAQItem[];
}

export const FAQPage: React.FC<FAQPageProps> = ({ onBack, onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<string | null>("0-0");

  const toggleAccordion = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const faqData: FAQSection[] = [
    {
      category: "Travel Essentials",
      items: [
        {
          question: "Morocco Entry Requirements",
          icon: <FileText className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Most tourists from western countries do not require a VISA in advance to visit Morocco. You will be given a 90 day Tourist Visa on entry, indicated by a number that is stamped or handwritten into your passport on your first entry. If you are returning to Morocco, you will not get another number.</p>
              <p>You are required to have a passport that is valid for 3 months after trip to Morocco.</p>
              <div className="bg-indigo/5 p-5 border-l-4 border-gold mt-4">
                <p className="font-display font-bold text-indigo mb-2 text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <Info size={14} className="text-gold" /> Immigration Tip:
                </p>
                <p className="text-sm italic mb-3">You could be asked a series of questions when you meet with the Immigration agent. Two questions to note are these:</p>
                <ol className="text-sm list-decimal pl-4 space-y-3">
                  <li><strong>Address of Stay:</strong> Provide the name of the hotel for your first night in Morocco. You can tell them you are travelling with <strong>Made For Morocco</strong>.</li>
                  <li><strong>Boarding Pass:</strong> They may ask you to present the boarding pass for the flight you just arrived on. Keep it handy.</li>
                </ol>
              </div>
            </div>
          )
        },
        {
          question: "Languages",
          icon: <Languages className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>There are 2 official languages in Morocco: Arabic and Amazigh (Berber).</p>
              <p>However, most Moroccans speak 4 to 5 languages before leaving middle school. French is pervasive in the cities and among some of the educated villages. <strong>Darija</strong> is the Moroccan dialect of Arabic spoken among locals. It is not a written language so you will not find many translator services.</p>
              <p>Many Moroccans who interface with tourists also speak English. It is best to rely on French and English and to lean on your <strong>Made For Morocco</strong> guide for assistance in other communications.</p>
            </div>
          )
        }
      ]
    },
    {
      category: "Finance & Connectivity",
      items: [
        {
          question: "Currency and Currency Conversion",
          icon: <Wallet className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>The currency in Morocco is the Moroccan dirham (MAD or DHS). Morocco currently has a closed economy which means you can only use dirham inside Morocco. We encourage you to manage your cash carefully towards the end of your trip so you don’t have any dirhams to take out of the country.</p>
              <p>There are two ways to get local currency:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>ATMs:</strong> Use your bank card or multi-currency debit card. Withdrawal limit is usually 2,000 dhs ($200 USD) per transaction with a possible $5 foreign transaction fee.</li>
                <li><strong>Exchange:</strong> Bring US dollars or Euros and visit an exchange bureau.</li>
              </ul>
              <div className="bg-gold/10 p-4 italic text-sm border border-gold/20">
                <strong>Expert Advice:</strong> If you are travelling with <strong>Made For Morocco</strong>, there is no need to get cash at the airport where rates are high. Your driver will help you find a bureau or ATM in the city with more favourable rates.
              </div>
            </div>
          )
        },
        {
          question: "Can I use Credit Cards everywhere?",
          icon: <CreditCard className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Cash is always preferred for smaller items and in local shops. Visa, Mastercard, and to a lesser extent American Express, are accepted in established, larger stores and restaurants.</p>
              <p><strong>Tipping:</strong> Credit card terminals do not prompt for tips. Please prepare small bills for hand-to-hand tipping. In Riads, it is customary to tip the "whole house" in the central tip box on departure rather than tipping individuals during your stay.</p>
            </div>
          )
        },
        {
          question: "Phone | WiFi | SIM Cards",
          icon: <Smartphone className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Free WiFi is widely available in businesses, restaurants, and hotels. We recommend turning off data roaming to avoid surprise charges.</p>
              <p>You can purchase a local SIM card (Orange, INWI or MarocTelecom) when you arrive. They are very inexpensive—$10-$20 should cover your entire trip. Your <strong>Made For Morocco</strong> team will help you install and top up your card at a local shop upon arrival.</p>
            </div>
          )
        }
      ]
    },
    {
      category: "Local Etiquette & Wellness",
      items: [
        {
          question: "What to wear in Morocco",
          icon: <Shirt className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Morocco is a Muslim country with liberal views. We recommend that women dress more conservatively to avoid unwanted attention. Looser fitting clothing, longer skirts, and tops with sleeves are recommended.</p>
              <p><strong>Important Note:</strong> There is no place where anyone needs to cover their hair in any circumstance in Morocco. You will see all styles in major cities, but for respect, we recommend a scarf over shoulders when visiting more traditional areas.</p>
            </div>
          )
        },
        {
          question: "Water Safety",
          icon: <Droplets className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>While urban tap water is well treated, we recommend bottled water if you are sensitive to changes while travelling. In rural areas, rely 100% on bottled water.</p>
              <p><strong>Sustainability Tip:</strong> Purchase large 5L jugs and dispense into reusable bottles to reduce plastic waste. In the south, close to the desert, the water is salty; use bottled water for tooth brushing and drinking.</p>
            </div>
          )
        },
        {
          question: "Pharmacies",
          icon: <PlusSquare className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Pharmacies are plentiful but typically close on Sundays and holidays. While paracetamol and Imodium are easily available, you will NOT easily find antacid tablets, Gravol, or Benadryl.</p>
              <p><strong>Medical Support:</strong> If you need an EPI pen or Insulin, please bring it from home. Your <strong>Made For Morocco</strong> team will provide freezer packs to keep your medication cool during the day.</p>
            </div>
          )
        },
        {
          question: "Dietary Requirements",
          icon: <Utensils className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>Most restaurants easily accommodate vegetarians or pescatarians. Gluten-free and Vegan options are more limited outside major cities where bread is a primary staple.</p>
              <p><strong>Safety:</strong> Please let us know if you have serious medical allergies. We will provide French and Arabic translations to ensure your dietary safety throughout the trip.</p>
            </div>
          )
        },
        {
          question: "Electricity & Plugs",
          icon: <Zap className="text-gold" size={20} />,
          answer: (
            <div className="space-y-4">
              <p>The most common plug type is C (two round pins, common in Europe). Morocco operates on 220V/50Hz.</p>
              <p><strong>Design Note:</strong> Plugs are often "single gang" (one outlet per plate). We recommend bringing a USB hub to allow multiple devices to charge from a single outlet in your suite.</p>
            </div>
          )
        }
      ]
    }
  ];

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Travel FAQ | Essential Morocco Knowledge" 
         description="Everything you need to know before your Morocco journey. From visas to local customs, Made For Morocco provides expert guidance." 
      />
      
      {/* Redesigned High-Legibility Hero */}
      <header className="relative h-[65vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=1600&auto=format&fit=crop" 
              alt="Islamic Architectural Design" 
              className="w-full h-full object-cover"
            />
            {/* Darker Gradient for deep contrast */}
            <div className="absolute inset-0 bg-indigo/60 backdrop-blur-[2px]"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
             {/* Royal Frame Design - Solid Background for perfect visibility */}
             <div className="bg-indigo p-8 md:p-16 border border-gold shadow-2xl relative overflow-hidden group">
                {/* Decorative Pattern Layer */}
                <div className="absolute inset-0 bg-pattern-subtle opacity-10 pointer-events-none"></div>
                
                {/* Internal Decorative Frame */}
                <div className="absolute inset-3 border border-gold/30 pointer-events-none"></div>
                
                <div className="relative z-10">
                  <span className="text-gold font-display tracking-[0.5em] uppercase text-[10px] md:text-xs mb-6 block">KNOWLEDGE OF THE LAND</span>
                  <h1 className="text-4xl md:text-6xl font-display text-white uppercase leading-tight mb-4">
                    Have Questions?
                  </h1>
                  <p className="text-gold italic font-serif text-2xl md:text-3xl lowercase">
                    We have answers
                  </p>
                </div>
             </div>
          </div>
      </header>

      {/* FAQ Accordion Content */}
      <main className="max-w-4xl mx-auto px-6 py-24 relative z-10">
        <div className="space-y-24">
          {faqData.map((section, sIdx) => (
            <div key={sIdx} className="animate-fade-in-up" style={{ animationDelay: `${sIdx * 150}ms` }}>
              {/* Category Header */}
              <div className="flex items-center gap-6 mb-10">
                <h2 className="font-display text-indigo text-xl md:text-2xl tracking-[0.2em] uppercase whitespace-nowrap">
                  {section.category}
                </h2>
                <div className="h-[1px] flex-grow bg-gold/30"></div>
              </div>

              {/* Toggles Container */}
              <div className="space-y-4">
                {section.items.map((item, iIdx) => {
                  const id = `${sIdx}-${iIdx}`;
                  const isOpen = openIndex === id;
                  return (
                    <div key={id} className={`border border-gold/20 rounded-sm transition-all duration-500 overflow-hidden ${isOpen ? 'bg-white shadow-2xl ring-1 ring-gold/10 scale-[1.01]' : 'bg-white/40 hover:bg-white'}`}>
                      <button 
                        onClick={() => toggleAccordion(id)}
                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                      >
                        <div className="flex items-center gap-4">
                          <span className={`transition-transform duration-500 ${isOpen ? 'scale-110 rotate-[360deg]' : ''}`}>
                            {item.icon}
                          </span>
                          <span className={`font-display tracking-widest text-sm md:text-base transition-colors duration-300 ${isOpen ? 'text-terracotta' : 'text-indigo group-hover:text-gold'}`}>
                            {item.question.toUpperCase()}
                          </span>
                        </div>
                        {isOpen ? <ChevronUp className="text-gold" size={20} /> : <ChevronDown className="text-gold/50" size={20} />}
                      </button>
                      
                      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-8 pt-0 border-t border-gold/5 font-serif text-indigo/80 leading-relaxed text-sm md:text-base">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Support Section */}
        <div className="mt-32 text-center bg-indigo p-12 md:p-20 relative overflow-hidden group shadow-2xl border border-gold/20">
           <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none"></div>
           <div className="relative z-10">
              <HelpCircle className="text-gold mx-auto mb-8 animate-bounce" size={48} strokeWidth={1} />
              <h3 className="text-3xl md:text-5xl font-display text-white mb-6 uppercase tracking-wider leading-tight">STILL HAVE QUESTIONS?</h3>
              <p className="font-serif italic text-cream/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                "Our team is always here to provide clarity and ensure your Moroccan odyssey is perfect from the very first thought."
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-6">
                 <button 
                   onClick={() => onNavigate('atlas-route')}
                   className="px-12 py-5 bg-gold text-indigo font-display tracking-[0.3em] text-[10px] hover:bg-white transition-all duration-500 uppercase flex items-center justify-center gap-3 shadow-lg"
                 >
                   Connect With Us <MessageSquare size={14} />
                 </button>
                 <button 
                   onClick={onBack}
                   className="px-12 py-5 border border-white/20 text-white font-display tracking-[0.3em] text-[10px] hover:bg-white/10 transition-all duration-500 uppercase"
                 >
                   Back to Home
                 </button>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};