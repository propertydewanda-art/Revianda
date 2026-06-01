import { Phone, Instagram, MapPin, Mail, Award, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSectionFromFooter = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-neutral-950 border-t border-white/10 pt-20 pb-8 relative overflow-hidden">
      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5 text-left">
          
          {/* Brand Info */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-sm bg-neutral-900 border border-gold-400/40 flex items-center justify-center">
                <span className="font-sans text-sm font-extrabold text-gold-400">DP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-md font-extrabold tracking-wider text-white uppercase leading-none">
                  Dewanda<span className="text-gold-400">.</span>
                </span>
                <span className="text-[8px] text-neutral-500 tracking-[0.3em] uppercase font-extrabold leading-none mt-1.5">
                  Property Agent
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-450 leading-relaxed font-light">
              Konsultan agensi real estate premium tepercaya yang memfokuskan layanan pada hunian baru strategis, KPR DP 0%, dan pembinaan investasi properti aman di Indonesia.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-sm bg-neutral-900 border border-white/5 hover:border-gold-400 hover:text-gold-400 text-neutral-400 flex items-center justify-center transition-colors cursor-pointer"
                title="Ikuti Instagram Kami"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=6282114674720"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-sm bg-neutral-900 border border-white/5 hover:border-gold-400 hover:text-gold-400 text-neutral-400 flex items-center justify-center transition-colors cursor-pointer"
                title="Hubungi WhatsApp Kami"
              >
                <Phone size={14} />
              </a>
            </div>
          </div>

          {/* Quick Navigation links */}
          <div className="space-y-5">
            <h4 className="font-sans text-xs font-bold uppercase text-white tracking-widest relative pb-2.5">
              Tautan Navigasi
              <span className="absolute bottom-0 left-0 w-8 h-px bg-gold-400" />
            </h4>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-neutral-450 hover:text-gold-400 transition-colors text-[10px] text-left uppercase tracking-wider font-bold cursor-pointer"
              >
                Beranda Utama
              </button>
              <button
                onClick={() => scrollToSectionFromFooter('about')}
                className="text-neutral-450 hover:text-gold-400 transition-colors text-[10px] text-left uppercase tracking-wider font-bold cursor-pointer"
              >
                Tentang Dewanda Property
              </button>
              <button
                onClick={() => scrollToSectionFromFooter('listings')}
                className="text-neutral-450 hover:text-gold-400 transition-colors text-[10px] text-left uppercase tracking-wider font-bold cursor-pointer"
              >
                Listing Rumah & Cluster
              </button>
              <button
                onClick={() => scrollToSectionFromFooter('benefits')}
                className="text-neutral-450 hover:text-gold-400 transition-colors text-[10px] text-left uppercase tracking-wider font-bold cursor-pointer"
              >
                Poin Keunggulan Layanan
              </button>
              <button
                onClick={() => scrollToSectionFromFooter('testimonials')}
                className="text-neutral-450 hover:text-gold-400 transition-colors text-[10px] text-left uppercase tracking-wider font-bold cursor-pointer"
              >
                Testimoni Kepuasan KPR
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-5">
            <h4 className="font-sans text-xs font-bold uppercase text-white tracking-widest relative pb-2.5">
              Detail Kontak Resmi
              <span className="absolute bottom-0 left-0 w-8 h-px bg-gold-400" />
            </h4>
            
            <div className="space-y-3.5 text-xs text-neutral-400 font-light">
              <div className="flex gap-2.5 items-start">
                <Phone size={14} className="text-gold-400 mt-1 shrink-0" />
                <div>
                  <span className="block text-[8px] text-neutral-500 font-extrabold uppercase tracking-widest">WhatsApp Priority</span>
                  <a href="tel:+6282114674720" className="text-white hover:text-gold-400 font-medium">+62 821-1467-4720</a>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <Mail size={14} className="text-gold-400 mt-1 shrink-0" />
                <div>
                  <span className="block text-[8px] text-neutral-500 font-extrabold uppercase tracking-widest">Surat Elektronik</span>
                  <a href="mailto:info@dewandaproperty.com" className="text-white hover:text-gold-400 font-medium">info@dewandaproperty.com</a>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <Clock size={14} className="text-gold-400 mt-1 shrink-0" />
                <div>
                  <span className="block text-[8px] text-neutral-500 font-extrabold uppercase tracking-widest">Jam Kunjungan / Kantor</span>
                  <p className="text-white font-medium">Setiap Hari: 08.00 s/d 18.00 WIB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Office Location */}
          <div className="space-y-5">
            <h4 className="font-sans text-xs font-bold uppercase text-white tracking-widest relative pb-2.5">
              Lokasi Kantor Utama
              <span className="absolute bottom-0 left-0 w-8 h-px bg-gold-400" />
            </h4>
            
            <div className="space-y-3 font-light text-xs text-neutral-400">
              <div className="flex gap-2.5 items-start">
                <MapPin size={15} className="text-gold-400 mt-1 shrink-0" />
                <p className="leading-relaxed text-neutral-300 text-xs text-left">
                  <strong className="uppercase font-bold tracking-wider text-[10px] text-white">Gading Serpong Commercial Park</strong><br />
                  Ruko Golden Boulevard Blok G4 No. 12,<br />
                  Kec. Kelapa Dua, Gading Serpong, Tangerang,<br />
                  Banten 15810
                </p>
              </div>

              {/* Verified badge with gold frame */}
              <div className="p-3.5 rounded-sm bg-neutral-900 border border-white/5 flex items-center gap-2">
                <Award size={16} className="text-gold-400 shrink-0" />
                <span className="text-[9px] font-bold text-white uppercase tracking-wider">
                  AREBI Certified Agent (ID: AR-28109)
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Sub-Footer Copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-wider text-neutral-500 gap-4">
          <p className="text-center sm:text-left">
            &copy; {currentYear} <strong className="text-neutral-400 font-extrabold">Dewanda Property</strong>. Seluruh Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-4">
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Kebijakan Privasi</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Syarat & Ketentuan</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Lisensi Agent</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
