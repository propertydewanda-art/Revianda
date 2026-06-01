import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowUp } from 'lucide-react';

export default function FloatingCTA() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const triggerScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleWhatsAppClick = () => {
    const defaultText = encodeURIComponent("Halo Dewanda Property! 👋 Saya mengunjungi website Anda dan ingin berkonsultasi mengenai program DP 0% serta melihat listing rumah baru yang tersedia. Mohon bantuannya, terima kasih!");
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const waUrl = isMobile 
      ? `https://api.whatsapp.com/send?phone=6282114674720&text=${defaultText}` 
      : `https://web.whatsapp.com/send?phone=6282114674720&text=${defaultText}`;
    
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Scroll to Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={triggerScrollTop}
            className="p-3 rounded-sm bg-neutral-900 border border-white/10 hover:border-gold-400 text-gold-400 hover:text-white shadow-xl cursor-pointer transition-all duration-300 group"
            title="Kembali ke Atas"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Pulsing Floating WhatsApp button */}
      <motion.button
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: 'spring',
          stiffness: 260,
          damping: 20,
          delay: 1 
        }}
        onClick={handleWhatsAppClick}
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-sm bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold flex items-center justify-center shadow-[0_4px_30px_rgba(16,185,129,0.35)] cursor-pointer group relative overflow-visible"
        title="Konsultasi WhatsApp Prioritas"
      >
        {/* Dynamic golden pulse aura rings */}
        <span className="absolute -inset-1.5 rounded-sm bg-emerald-500/20 border border-emerald-500/30 animate-ping -z-10" />
        <span className="absolute -inset-3.5 rounded-sm bg-emerald-500/10 border border-emerald-500/10 animate-pulse -z-10" />

        <Phone size={24} className="group-hover:rotate-12 transition-transform fill-neutral-950 text-neutral-950 stroke-[2.5]" />
        
        {/* Tooltip Badge */}
        <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex items-center">
          <div className="px-3.5 py-1.5 rounded-sm bg-neutral-950 border border-white/10 shadow-2xl flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-none bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-bold text-white uppercase tracking-widest">
              Dewa Online (Balas Cepat)
            </span>
          </div>
          {/* Arrow bubble tail */}
          <div className="w-2 h-2 bg-neutral-950 border-r border-t border-white/10 rotate-45 -ml-1 rounded-none" />
        </div>
      </motion.button>
    </div>
  );
}
