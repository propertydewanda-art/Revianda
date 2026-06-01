import { motion } from 'motion/react';
import { Home, MessageCircle, Calendar, Zap, MapPin, TrendingUp, HelpCircle } from 'lucide-react';
import { BENEFITS } from '../data';

export default function BenefitSection() {
  // Simple mapping of icon names from string key to React Element
  const renderIcon = (iconName: string) => {
    const iconProps = { className: "text-gold-400 w-6 h-6 group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case 'Home':
        return <Home {...iconProps} />;
      case 'MessageCircle':
        return <MessageCircle {...iconProps} />;
      case 'Calendar':
        return <Calendar {...iconProps} />;
      case 'Zap':
        return <Zap {...iconProps} />;
      case 'MapPin':
        return <MapPin {...iconProps} />;
      case 'TrendingUp':
        return <TrendingUp {...iconProps} />;
      default:
        return <HelpCircle {...iconProps} />;
    }
  };

  return (
    <section id="benefits" className="py-24 bg-neutral-900 relative overflow-hidden">
      {/* Structural golden corner highlight */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-400/5 rotate-45 border border-white/5 pointers-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            STRATEGIS DAN EFISIENSI
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase">
            Kenapa Beli Rumah Lewat Kami?
          </h2>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto" />
          <p className="text-sm text-neutral-400 font-light max-w-sm sm:max-w-md mx-auto">
            Kami menjamin perlindungan transaksi yang andal dengan aneka keuntungan finansial & operasional VIP bagi seluruh klan pembeli kami.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((ben, idx) => {
            return (
              <motion.div
                key={ben.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group p-8 rounded-sm bg-neutral-950/60 border border-white/5 hover:border-gold-400/30 hover:bg-neutral-950 transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  {/* Icon Area */}
                  <div className="w-12 h-12 rounded-sm bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:border-gold-400/40 group-hover:bg-neutral-900 transition-all duration-300">
                    {renderIcon(ben.iconName)}
                  </div>

                  {/* Benefit Title and description */}
                  <div className="space-y-2">
                    <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white group-hover:text-gold-400 transition-colors">
                      {ben.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                      {ben.description}
                    </p>
                  </div>
                </div>

                {/* Micro-indicator bottom line decoration */}
                <div className="w-0 h-0.5 bg-gold-400 group-hover:w-12 transition-all duration-500 mt-6" />
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Trust Tease */}
        <div className="bg-neutral-950 border border-white/10 p-8 rounded-sm mt-16 text-center space-y-4 max-w-4xl mx-auto">
          <p className="font-sans text-sm text-neutral-400 uppercase tracking-wider leading-relaxed">
            "Kepercayaan Anda adalah prioritas utama kami. Kami bangga bekerja sama dengan 12+ bank terkemuka di Indonesia untuk memberi Anda kesepakatan KPR paling ideal dengan persetujuan cepat."
          </p>
          <div className="h-px bg-white/5 my-4" />
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-40 hover:opacity-80 transition-opacity duration-300 text-xs tracking-widest font-extrabold text-white">
            <span>BANK MANDIRI</span>
            <span>BANK BCA</span>
            <span>BANK BNI</span>
            <span>BANK BRI</span>
            <span>BANK BTN</span>
          </div>
        </div>

      </div>
    </section>
  );
}
