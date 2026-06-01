import { motion } from 'motion/react';
import { CheckCircle2, ShieldAlert, Award, FileSpreadsheet, Headset } from 'lucide-react';

export default function AboutSection() {
  const coreValues = [
    {
      title: "Pendampingan Pembelian Rumah",
      desc: "Kami tidak hanya mencarikan rumah, tapi mendampingi Anda di setiap langkah: mulai dari peninjauan berkas, kualifikasi bank, hingga penandatanganan akad di hadapan notaris.",
      icon: Award
    },
    {
      title: "Fokus Rumah Baru & Investasi Properti",
      desc: "Menghubungkan langsung dengan developer terpilih yang memiliki rekam jejak tangguh untuk menjamin legalitas aman dan bangunan berspesifikasi premium.",
      icon: CheckCircle2
    },
    {
      title: "Sesi Konsultasi 100% Gratis",
      desc: "Konsultasikan simulasi finansial Anda, kelayakan BI checking, KPR, dan struktur bunga tanpa komitmen biaya konsultasi apa pun.",
      icon: Headset
    },
    {
      title: "Proses Cepat & Praktis",
      desc: "Tim administrasi internal kami bergerak cepat dalam memproses dan mengajukan berkas Anda ke berbagai jaringan kerja sama perbankan terpercaya kami.",
      icon: FileSpreadsheet
    },
    {
      title: "Rekomendasi Sesuai Anggaran",
      desc: "Kami merekomendasikan pilihan hunian terbaik secara transparan yang pas dengan kapasitas finansial jangka panjang keluarga Anda.",
      icon: ShieldAlert
    }
  ];

  return (
    <section id="about" className="py-24 bg-neutral-900 relative overflow-hidden">
      {/* Structural backgrounds */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-400/5 rotate-45 border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Interactive Architectural Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-gold-400" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-gold-400/40" />

            <div className="rounded-sm overflow-hidden bg-neutral-800 p-2 border border-white/5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Dewanda Exclusive Interior Concept"
                className="w-full h-auto object-cover rounded-sm shadow-lg transition-transform duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Float badge */}
            <div className="absolute -bottom-6 left-6 right-6 p-6 rounded-sm bg-neutral-950/95 border border-white/10 shadow-2xl">
              <p className="font-sans text-sm font-bold text-gold-400 leading-tight uppercase tracking-wider">
                "Rumah adalah awal dari kebahagiaan & investasi berharga bagi masa depan Anda."
              </p>
              <div className="h-px bg-white/10 my-3" />
              <div className="flex justify-between items-center text-[10px] sm:text-xs">
                <span className="font-bold uppercase tracking-widest text-white">
                  Dewanda Property
                </span>
                <span className="text-neutral-500 uppercase font-bold tracking-wider">Owner & Founder</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative and Brand Merits */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                KENAPA DEWANDA PROPERTY?
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
                Agensi Properti Kredibel & <br className="hidden sm:inline" />
                Didedikasikan Untuk Impian Anda
              </h2>
              <div className="w-16 h-0.5 bg-gold-400" />
              <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl pt-2 font-light">
                Kami memahami bahwa membeli rumah baru adalah salah satu keputusan finansial terbesar dalam hidup Anda. Itulah alasan Dewanda Property hadir bukan sekadar sebagai pemasar, melainkan sebagai partner tepercaya yang melindungi kenyamanan finansial dan masa depan keluarga Anda.
              </p>
            </div>

            {/* List elements Accordion/Grid style */}
            <div className="flex flex-col gap-4">
              {coreValues.map((val, idx) => {
                const IconComp = val.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="p-5 rounded-sm bg-neutral-800/30 border border-white/5 hover:border-gold-400/30 hover:bg-neutral-850 transition-all duration-300 flex gap-4 items-start group"
                  >
                    <div className="p-3 bg-neutral-900 border border-white/10 text-gold-400 group-hover:border-gold-400/40 group-hover:text-gold-300 transition-colors shrink-0">
                      <IconComp size={18} />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-bold text-white group-hover:text-gold-400 transition-colors text-xs uppercase tracking-wider">
                        {val.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                        {val.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
