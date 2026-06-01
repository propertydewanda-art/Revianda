import { useState, useEffect } from 'react';
import { Menu, X, Phone, Database } from 'lucide-react';

interface NavbarProps {
  onOpenLeads: () => void;
  leadsCount: number;
}

export default function Navbar({ onOpenLeads, leadsCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link highlight on scroll
      const sections = ['home', 'about', 'listings', 'benefits', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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

  const menuItems = [
    { label: 'Beranda', id: 'home' },
    { label: 'Tentang Kami', id: 'about' },
    { label: 'Listing Rumah', id: 'listings' },
    { label: 'Keunggulan', id: 'benefits' },
    { label: 'Testimoni', id: 'testimonials' },
    { label: 'Konsultasi', id: 'contact' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-neutral-950/95 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-gradient-to-tr from-gold-500 to-gold-200 rotate-45 flex items-center justify-center transition-all duration-300">
              <span className="text-xs font-black text-neutral-950 -rotate-45">DP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg font-extrabold tracking-widest text-white uppercase sm:text-xl">
                Dewanda<span className="text-gold-400">.</span>
              </span>
              <span className="text-[9px] text-neutral-400 tracking-[0.25em] uppercase font-bold leading-none">
                Property Agent
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wider transition-all duration-300 relative uppercase cursor-pointer ${
                  activeSection === item.id
                    ? 'text-gold-400'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gold-400" />
                )}
              </button>
            ))}
          </div>

          {/* Conversion Actions */}
          <div className="hidden md:flex items-center gap-3">
            {leadsCount > 0 && (
              <button
                onClick={onOpenLeads}
                className="p-2 text-neutral-400 hover:text-gold-400 transition-all duration-300 rounded-sm hover:bg-neutral-900/50 relative cursor-pointer group"
                title="Lihat Database Lead Masuk"
              >
                <Database size={20} className="group-hover:scale-105 transition-transform" />
                <span className="absolute -top-1 -right-1 bg-gold-400 text-neutral-950 font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {leadsCount}
                </span>
              </button>
            )}

            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold-500 hover:bg-gold-400 text-white font-bold text-xs py-2.5 px-6 rounded-sm uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 cursor-pointer"
            >
              <Phone size={14} className="animate-bounce" />
              <span>WhatsApp Konsultasi</span>
            </button>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="flex items-center gap-2 md:hidden">
            {leadsCount > 0 && (
              <button
                onClick={onOpenLeads}
                className="p-2 text-gray-400 hover:text-gold-400 transition-all duration-300 rounded-full relative"
              >
                <Database size={18} />
                <span className="absolute -top-0.5 -right-0.5 bg-gold-400 text-neutral-950 font-bold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {leadsCount}
                </span>
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-sm text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none transition-colors border border-white/10"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-neutral-950/95 backdrop-blur-lg border-b border-white/10 py-4 px-6 flex flex-col gap-4 animate-fadeIn transition-all duration-300 shadow-xl">
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`py-3 text-left text-xs font-bold tracking-wider uppercase border-b border-white/5 transition-colors cursor-pointer ${
                  activeSection === item.id ? 'text-gold-400 pl-2 border-l-2 border-l-gold-400' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => scrollToSection('contact')}
            className="w-full bg-gold-500 text-white font-bold py-3 px-4 rounded-sm shadow-md text-center text-xs uppercase tracking-widest transition-all hover:bg-gold-400 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Phone size={14} />
            <span>KONSULTASI GRATIS SEKARANG</span>
          </button>
        </div>
      )}
    </nav>
  );
}
