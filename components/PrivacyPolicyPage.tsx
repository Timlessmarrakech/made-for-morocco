import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { SEO } from './SEO';

interface PrivacyPolicyPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack, onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cream text-indigo font-sans antialiased overflow-x-hidden animate-fade-in min-h-screen">
      <SEO 
         title="Privacy Policy" 
         description="Privacy Policy for Made For Morocco. Learn how we protect and manage your personal data." 
      />
      
      <header className="relative pt-40 pb-20 bg-indigo text-cream overflow-hidden">
          <div className="absolute inset-0 bg-pattern-subtle opacity-5 pointer-events-none"></div>
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
            <ShieldCheck size={48} className="text-gold mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-6xl font-display mb-4 uppercase tracking-widest">
              Privacy <span className="text-gold italic font-serif">Policy</span>
            </h1>
            <p className="font-serif italic text-cream/60">Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20">
         <div className="bg-white p-8 md:p-16 shadow-2xl rounded-sm border-t-8 border-gold prose prose-indigo max-w-none">
            <h2 className="font-display text-2xl text-indigo mb-6">Who We Are</h2>
            <p className="text-indigo/80 leading-relaxed mb-8">
              Made For Morocco (referred to as “we,” “us,” or “our”) is committed to protecting and respecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you visit our website, book a tour, or interact with us.
            </p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">1. Information We Collect</h2>
            <p className="text-indigo/80 mb-4">We collect and process different types of information to provide you with our services, including:</p>
            <ul className="list-disc pl-6 space-y-2 text-indigo/80 mb-8">
               <li><strong>Personal Information:</strong> Name, email address, phone number, and other personal details that you voluntarily provide.</li>
               <li><strong>Booking Information:</strong> Travel preferences, tour dates, and other information relevant to the booking process.</li>
               <li><strong>Payment Information:</strong> To complete your booking, we may collect credit card or other payment information via a secure third-party payment processor.</li>
               <li><strong>Website Usage Data:</strong> Information about how you access and interact with our website, such as IP address, browser type, and page visits.</li>
            </ul>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">2. How We Use Your Information</h2>
            <p className="text-indigo/80 mb-4">We use the information collected for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2 text-indigo/80 mb-8">
               <li>To process and confirm your bookings and communicate with you about your trip.</li>
               <li>To improve our website, services, and customer experience.</li>
               <li>To comply with legal obligations.</li>
               <li>To send you marketing communications, with your consent, about our tours, promotions, and news.</li>
            </ul>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">3. Information Sharing And Disclosure</h2>
            <p className="text-indigo/80 mb-4">We may share your personal information in limited circumstances, including:</p>
            <ul className="list-disc pl-6 space-y-2 text-indigo/80 mb-4">
               <li><strong>Service Providers:</strong> Third-party companies that support our services, such as payment processors or website hosting providers.</li>
               <li><strong>Legal Compliance:</strong> When required by law, we may disclose information to regulatory or government authorities.</li>
            </ul>
            <p className="text-indigo/80 font-bold mb-8">We will never sell your personal information to third-party vendors in any situation.</p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">4. Data Security</h2>
            <p className="text-indigo/80 leading-relaxed mb-8">
              We take reasonable measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no internet-based service is entirely secure. We encourage you to take your own precautions when using our services.
            </p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">5. International Data Transfers</h2>
            <p className="text-indigo/80 leading-relaxed mb-8">
              Made For Morocco operates from locations in both Morocco and Canada. As such, your data may be transferred and processed in these countries, where data protection laws may differ from those in your country of residence.
            </p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">6. Your Rights</h2>
            <p className="text-indigo/80 mb-4">Depending on your location, you may have the following rights regarding your personal data:</p>
            <ul className="list-disc pl-6 space-y-2 text-indigo/80 mb-4">
               <li><strong>Access:</strong> The right to request access to your personal data.</li>
               <li><strong>Correction:</strong> The right to request correction of inaccurate or incomplete data.</li>
               <li><strong>Deletion:</strong> The right to request deletion of your personal data.</li>
               <li><strong>Objection:</strong> The right to object to processing based on legitimate interests.</li>
            </ul>
            <p className="text-indigo/80 mb-8">To exercise these rights, please contact us at <a href="mailto:hello@madeformorocco.com" className="text-gold hover:text-indigo transition-colors underline">hello@madeformorocco.com</a>.</p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">7. Retention Of Data</h2>
            <p className="text-indigo/80 leading-relaxed mb-8">
              We retain your information only as long as necessary to fulfill the purposes outlined in this policy or as required by law.
            </p>

            <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">8. Contact Information</h2>
            <p className="text-indigo/80 mb-4">If you have questions about this Privacy Policy or wish to make a request, you can reach us at:</p>
            <p className="text-indigo/80"><strong>Email:</strong> <a href="mailto:hello@madeformorocco.com" className="text-gold hover:text-indigo transition-colors underline">hello@madeformorocco.com</a></p>

            <div className="mt-12 pt-8 border-t border-indigo/10">
               <h2 className="font-display text-2xl text-indigo mb-6 uppercase tracking-wider">9. Updates To This Privacy Policy</h2>
               <p className="text-indigo/80 leading-relaxed">
                 We may update this Privacy Policy periodically. We encourage you to review it regularly to stay informed about how we are protecting your information.
               </p>
            </div>
         </div>

         <div className="mt-12 text-center">
            <button 
              onClick={onBack}
              className="inline-flex items-center gap-2 px-8 py-3 bg-indigo text-gold font-display text-xs tracking-widest uppercase hover:bg-gold hover:text-indigo transition-all duration-300 shadow-lg"
            >
              <ArrowLeft size={14} /> Return to Home
            </button>
         </div>
      </main>
    </div>
  );
};