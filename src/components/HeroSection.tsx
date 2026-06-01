import { motion } from 'motion/react';
import { Phone, ArrowRight, Home, ShieldCheck, Percent, Banknote } from 'lucide-react';

interface HeroSectionProps {
  onExploreListings: () => void;
  onConsultation: () => void;
}

export default function HeroSection({ onExploreListings, onConsultation }: HeroSectionProps) {
  const badges = [
    { label: "DP 0% Program", icon: Percent, desc: "Bebas Biaya Awal" },
    { label: "Lokasi Strategis", icon: Home, desc: "Akses Tol & MRT" },
    { label: "Harga Bersahabat", icon: Banknote, desc: "Mulai 900 Jt-an" },
    { label: "Cicilan Ringan", icon: ShieldCheck, desc: "Mulai 4.9 Jt/Bln" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-24 pb-16 lg:pb-24">
      {/* Background Image with Deep Dark Radial Gradients */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=95"
          alt="Dewanda Luxury Modern House Portfolio"
          className="w-full h-full object-cover scale-105 select-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Decorative Rotating Geometric Light Streak */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/5 rotate-45 border border-white/5 pointer-events-none z-10" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content Block */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Exclusive Tag */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex gap-2"
            >
              <span className="px-3 py-1 bg-gold-400/20 border border-gold-400/50 text-gold-400 text-[10px] font-bold uppercase tracking-wider rounded-sm">
                DP 0% Program
              </span>
              <span className="px-3 py-1 bg-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wider rounded-sm">
                Modern Living
              </span>
            </motion.div>

            {/* Premium Typography Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-tight leading-[1.1] uppercase">
                Temukan Rumah <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-100 to-gold-400 font-extrabold">
                  Impian Anda
                </span>
              </h1>
              <p className="max-w-xl text-sm sm:text-base md:text-lg text-neutral-400 leading-relaxed font-light">
                Dewanda Property membantu Anda mendapatkan hunian strategis, modern, dan bernilai investasi tinggi secara transparan dan aman.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4"
            >
              <button
                onClick={onConsultation}
                className="px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-gold-500 hover:text-white transition-all cursor-pointer"
              >
                Booking Survey
              </button>

              <button
                onClick={onExploreListings}
                className="px-8 py-4 border border-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-white/10 transition-all cursor-pointer inline-flex items-center justify-center gap-2 group"
              >
                <span>Lihat Listing</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Quick trust counter with Geometric left-border style */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 mt-8 w-full sm:w-auto"
            >
              <div className="p-4 border-l-2 border-gold-400 bg-white/5 rounded-sm">
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">Units Sold</p>
              </div>
              <div className="p-4 border-l-2 border-gold-400 bg-white/5 rounded-sm">
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">Locations</p>
              </div>
              <div className="p-4 border-l-2 border-gold-400 bg-white/5 rounded-sm">
                <p className="text-2xl font-bold text-white">0%</p>
                <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">DP Program</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Mini Promo Badge Cards Grid */}
          <div className="lg:col-span-5 relative w-full mt-4 lg:mt-0 flex flex-col justify-center h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="grid grid-cols-2 gap-4 w-full"
            >
              {badges.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                    className="p-5 rounded-sm bg-neutral-900/80 backdrop-blur-md border border-white/5 shadow-lg hover:border-gold-400/50 transition-all duration-300 group flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 rotate-45 bg-neutral-800 flex items-center justify-center border border-white/10 group-hover:border-gold-400/50 transition-colors">
                      <Icon className="-rotate-45 text-gold-400 w-5 h-5 group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-white group-hover:text-gold-400 transition-colors text-sm">
                        {badge.label}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-tight">
                        {badge.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Quick floating detail banner */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-6 -right-2 bg-neutral-900/95 backdrop-blur-lg border border-white/10 px-4 py-2 sm:px-5 sm:py-3 rounded-sm shadow-xl flex items-center gap-3"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                VIP Survey Buka Hari Ini
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
