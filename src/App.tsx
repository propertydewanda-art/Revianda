import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ChevronRight, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturedListing from './components/FeaturedListing';
import BenefitSection from './components/BenefitSection';
import TestimonialSection from './components/TestimonialSection';
import ContactForm from './components/ContactForm';
import LeadsDrawer from './components/LeadsDrawer';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import { LeadSubmission } from './types';

export default function App() {
  // Core Page States
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [isLeadsDrawerOpen, setIsLeadsDrawerOpen] = useState(false);
  const [prefilledPropertyForSurvey, setPrefilledPropertyForSurvey] = useState('');

  // Feed Leads state on mount
  useEffect(() => {
    // Elegant intro preloader simulation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    const savedLeads = localStorage.getItem('dewanda_leads');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        console.error("Error parsing saved leads: ", e);
      }
    }

    return () => clearTimeout(timer);
  }, []);

  const handleLeadAdded = (newLead: LeadSubmission) => {
    setLeads(prevLeads => {
      const updated = [newLead, ...prevLeads];
      return updated;
    });
  };

  const handleUpdateLeadStatus = (id: string, nextStatus: 'Baru' | 'Dihubungi' | 'Closing') => {
    const updated = leads.map(l => l.id === id ? { ...l, status: nextStatus } : l);
    setLeads(updated);
    localStorage.setItem('dewanda_leads', JSON.stringify(updated));
  };

  const handleClearLeads = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus seluruh rekaman dummy lead?")) {
      localStorage.removeItem('dewanda_leads');
      setLeads([]);
      setIsLeadsDrawerOpen(false);
    }
  };

  const handleSelectPropertySurvey = (propertyName: string) => {
    setPrefilledPropertyForSurvey(propertyName);
    // Reset parameter after a delay so that it triggers correctly on next clicks
    setTimeout(() => {
      setPrefilledPropertyForSurvey('');
    }, 1000);
  };

  const handleOpenWhatsAppContact = (propertyName: string) => {
    const defaultText = encodeURIComponent(`Halo Dewanda Property! 👋 Saya ingin bertanya mengenai rincian detail spesifikasi & program DP 0% untuk unit *${propertyName}*. Mohon dikirimkan e-brochure resminya. Terima kasih!`);
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const waUrl = isMobile 
      ? `https://api.whatsapp.com/send?phone=6282114674720&text=${defaultText}` 
      : `https://web.whatsapp.com/send?phone=6282114674720&text=${defaultText}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white relative">
      {/* Intro Preloader Frame */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 bg-neutral-950 z-[100] flex flex-col items-center justify-center space-y-8"
          >
            {/* Elegant glowing vector badge logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative p-4"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rotate-45 border border-gold-400 flex items-center justify-center bg-neutral-900 shadow-2xl shadow-gold-400/10">
                <span className="-rotate-45 font-sans text-xl sm:text-2xl font-extrabold text-gold-400 tracking-wider">DP</span>
              </div>
              <span className="absolute -inset-1 rotate-45 border border-gold-400/10 animate-pulse" />
            </motion.div>

            {/* Brand typography outline */}
            <div className="text-center space-y-2">
              <h2 className="font-sans text-2xl font-bold tracking-[0.25em] text-white uppercase">
                Dewanda<span className="text-gold-400">.</span>
              </h2>
              <div className="flex items-center justify-center gap-1.5">
                <span className="w-1 h-1 bg-gold-400 animate-ping" />
                <span className="text-[9px] text-neutral-400 tracking-[0.4em] font-extrabold uppercase leading-none">
                  Luxury Real Estate Agent
                </span>
              </div>
            </div>

            {/* Light progress outline */}
            <div className="w-32 h-px bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="h-full bg-gold-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Structure */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          {/* Global SEO Schema meta placeholders in script form */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              "name": "Dewanda Property Agent",
              "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
              "telephone": "+62-821-1467-4720",
              "email": "info@dewandaproperty.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Ruko Golden Boulevard Blok G4 No. 12, Gading Serpong",
                "addressLocality": "Tangerang",
                "addressRegion": "Banten",
                "postalCode": "15810",
                "addressCountry": "ID"
              },
              "priceRange": "Rp 980,000,000 - Rp 2,100,000,000"
            })}
          </script>

          {/* Sticky Navbar Component */}
          <Navbar 
            onOpenLeads={() => setIsLeadsDrawerOpen(true)} 
            leadsCount={leads.length} 
          />

          {/* Sections Assemblage */}
          <HeroSection 
            onExploreListings={() => {
              const el = document.getElementById('listings');
              if (el) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elRect = el.getBoundingClientRect().top;
                const elPosition = elRect - bodyRect;
                const offsetPosition = elPosition - offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: 'smooth'
                });
              }
            }}
            onConsultation={() => {
              const el = document.getElementById('contact');
              if (el) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elRect = el.getBoundingClientRect().top;
                const elPosition = elRect - bodyRect;
                const offsetPosition = elPosition - offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: 'smooth'
                });
              }
            }}
          />

          <AboutSection />

          <FeaturedListing 
            onSelectPropertySurvey={handleSelectPropertySurvey} 
            onOpenWhatsAppContact={handleOpenWhatsAppContact} 
          />

          <BenefitSection />

          <TestimonialSection />

          <ContactForm 
            prefilledProperty={prefilledPropertyForSurvey}
            onLeadAdded={handleLeadAdded} 
          />

          <Footer />

          {/* Floating Controls */}
          <FloatingCTA />

          {/* Hidden/Admin Console Leads Drawer */}
          <LeadsDrawer 
            isOpen={isLeadsDrawerOpen}
            onClose={() => setIsLeadsDrawerOpen(false)}
            leads={leads}
            onUpdateStatus={handleUpdateLeadStatus}
            onClearLeads={handleClearLeads}
          />
        </motion.div>
      )}
    </div>
  );
}
