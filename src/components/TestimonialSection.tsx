import { motion } from 'motion/react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-400/5 rotate-45 border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            TESTIMONI VERIFIKASI PELANGGAN
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase">
            Apa Kata Mereka Tentang Kami?
          </h2>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto" />
          <p className="text-sm text-neutral-400 font-light max-w-md mx-auto">
            Kisah nyata kesuksesan kepemilikan hunian impian bersama partner profesional Dewanda Property.
          </p>
        </div>

        {/* Testimonials Grid representation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => {
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="group p-8 rounded-sm bg-neutral-900 border border-white/5 hover:border-gold-400/30 transition-all duration-350 shadow-lg relative flex flex-col justify-between"
              >
                {/* Floating Quote Icon */}
                <span className="absolute top-6 right-6 text-gold-400/10 group-hover:text-gold-400/20 transition-colors pointer-events-none">
                  <Quote size={40} />
                </span>

                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={15} className="fill-gold-400 text-gold-400" />
                    ))}
                  </div>

                  {/* Comment narrative */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic font-light">
                    "{test.comment}"
                  </p>
                </div>

                {/* Identity Blocks */}
                <div className="border-t border-white/10 pt-6 mt-6 flex items-center gap-4">
                  {/* Photo Avatar */}
                  <div className="relative shrink-0">
                    <img
                      src={test.avatar}
                      alt={test.name}
                      style={{ width: '48px', height: '48px' }}
                      className="rounded-sm object-cover border border-white/10 group-hover:border-gold-400 transition-colors"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 bg-gold-400 text-neutral-950 p-0.5 border border-neutral-900 rounded-sm">
                      <ShieldCheck size={10} strokeWidth={2.5} />
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-white group-hover:text-gold-400 transition-colors">
                      {test.name}
                    </h4>
                    <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold">
                      {test.role}
                    </p>
                    <span className="inline-block text-[9px] font-bold text-gold-400 uppercase tracking-wider">
                      Unit: {test.propertyBought}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sub-quote branding message */}
        <div className="text-center mt-12 py-4">
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest leading-none font-bold">
            Seluruh testimoni di atas bersumber dari transaksi asli terverifikasi Notaris / PPAT rekanan Dewanda Property.
          </p>
        </div>

      </div>
    </section>
  );
}
