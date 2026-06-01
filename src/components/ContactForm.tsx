import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Send, Sparkles, CheckCircle2, User, HelpCircle, MapPin, DollarSign, RefreshCw } from 'lucide-react';
import { LeadSubmission } from '../types';
import { LOCATIONS } from '../data';

interface ContactFormProps {
  prefilledProperty: string;
  onLeadAdded: (newLead: LeadSubmission) => void;
}

export default function ContactForm({ prefilledProperty, onLeadAdded }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    budget: '',
    location: '',
    surveyDate: '',
    surveyTime: '',
    serviceType: 'general_consultation' as 'general_consultation' | 'survey_booking',
    propertyName: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Automatically update property field if selected from modal
  useEffect(() => {
    if (prefilledProperty) {
      setFormData(prev => ({
        ...prev,
        propertyName: prefilledProperty,
        serviceType: 'survey_booking'
      }));

      // Scroll smoothly to form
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
    }
  }, [prefilledProperty]);

  const budgetOptions = [
    "< Rp 900 Juta",
    "Rp 900 Juta - Rp 1.5 Milyar",
    "Rp 1.5 Milyar - Rp 2 Milyar",
    "> Rp 2 Milyar"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceTypeChange = (type: 'general_consultation' | 'survey_booking') => {
    setFormData(prev => ({
      ...prev,
      serviceType: type,
      // Clear survey info if type changed back
      ...(type === 'general_consultation' ? { surveyDate: '', surveyTime: '', propertyName: '' } : {})
    }));
  };

  const handleQuickBudgetClick = (b: string) => {
    setFormData(prev => ({ ...prev, budget: b }));
  };

  const handleQuickLocationClick = (loc: string) => {
    if (loc === 'Semua Lokasi') return;
    setFormData(prev => ({ ...prev, location: loc }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) {
      alert("Harap lengkapi nama dan nomor WhatsApp Anda.");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API response / micro loader
    setTimeout(() => {
      const newLead: LeadSubmission = {
        id: "lead-" + Date.now(),
        name: formData.name,
        whatsapp: formData.whatsapp,
        budget: formData.budget || "Belum ditentukan",
        location: formData.location || "DKI Jakarta & Sekitarnya",
        propertyName: formData.serviceType === 'survey_booking' ? (formData.propertyName || "Rumah Pilihan") : undefined,
        type: formData.serviceType,
        surveyDate: formData.serviceType === 'survey_booking' ? formData.surveyDate : undefined,
        surveyTime: formData.serviceType === 'survey_booking' ? formData.surveyTime : undefined,
        timestamp: new Date().toISOString(),
        status: 'Baru'
      };

      // Save to localStorage
      const existingLeads: LeadSubmission[] = JSON.parse(localStorage.getItem('dewanda_leads') || '[]');
      existingLeads.unshift(newLead);
      localStorage.setItem('dewanda_leads', JSON.stringify(existingLeads));

      // Trigger callback to refresh navbar indicator
      onLeadAdded(newLead);

      setIsSubmitting(false);
      setIsSuccess(true);

      // WhatsApp API Trigger with highly descriptive pitch copy
      let waMessage = "";
      if (formData.serviceType === 'survey_booking') {
        const propStr = formData.propertyName ? `untuk unit *${formData.propertyName}*` : "";
        const dateStr = formData.surveyDate ? `\n📅 *Tanggal:* ${formData.surveyDate}` : "";
        const timeStr = formData.surveyTime ? `\n⏰ *Waktu:* ${formData.surveyTime}` : "";
        waMessage = `Halo Dewanda Property! 👋\n\nSaya *${formData.name}* ingin menjadwalkan *Booking Survey Properti* ${propStr} dengan rincian berikut:\n${dateStr}${timeStr}\n\n📍 *Kawasan Diminati:* ${formData.location || 'Semua Area'}\n💰 *Estimasi Budget:* ${formData.budget || 'Belum Ditentukan'}\n📱 *No WhatsApp:* ${formData.whatsapp}\n\nMohon konfirmasi jadwal kunjungan kami. Terima kasih!`;
      } else {
        waMessage = `Halo Dewanda Property! 👋\n\nSaya *${formData.name}* ingin berkonsultasi secara gratis mengenai program *DP 0%* & pencarian rumah ideal.\n\n📍 *Kawasan Diminati:* ${formData.location || 'Semua Area'}\n💰 *Rencana Budget:* ${formData.budget || 'Belum Ditentukan'}\n📱 *No WhatsApp:* ${formData.whatsapp}\n\nMohon dibantu dengan rekomendasi unit terbaik. Terima kasih!`;
      }

      // Encode URL
      const encodedText = encodeURIComponent(waMessage);
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const waUrl = isMobile 
        ? `https://api.whatsapp.com/send?phone=6282114674720&text=${encodedText}` 
        : `https://web.whatsapp.com/send?phone=6282114674720&text=${encodedText}`;

      // Open WA window
      setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }, 1200);

    }, 1500);
  };

  const resetFormState = () => {
    setFormData({
      name: '',
      whatsapp: '',
      budget: '',
      location: '',
      surveyDate: '',
      surveyTime: '',
      serviceType: 'general_consultation',
      propertyName: ''
    });
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 bg-neutral-900 relative overflow-hidden">
      {/* Absolute Background Lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-400/5 rotate-45 border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text / Trust Blocks */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                KONSULTASI PRIORITAS VIP
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase leading-tight">
                Hubungi Agen & Klaim Kuota Promo!
              </h2>
              <div className="w-16 h-0.5 bg-gold-400" />
              <p className="text-sm text-neutral-400 leading-relaxed font-light">
                Isi formulir prioritas di samping untuk melapor langsung pada kami. Dapatkan persetujuan peninjauan KPR super cepat, dan voucher diskon khusus biaya pemeliharaan lingkungan selama 1 tahun pertama khusus pendaftar hari ini.
              </p>
            </div>

            {/* Quick stats list */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-neutral-950 rounded-sm border border-white/10 text-gold-400 animate-pulse">
                  <Phone size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider text-xs">Pendampingan Instan WhatsApp</h4>
                  <p className="text-xs text-neutral-450 font-light leading-relaxed">Balasan cepat di bawah 15 menit oleh agen berlisensi kami.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-neutral-950 rounded-sm border border-white/10 text-gold-400">
                  <Calendar size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider text-xs">Survey Showroom Fisik</h4>
                  <p className="text-xs text-neutral-450 font-light leading-relaxed">Penjemputan armada VIP & tour unit rumah contoh gratis di lokasi terpilih.</p>
                </div>
              </div>
            </div>

            {/* Branding Signature */}
            <div className="p-5 rounded-sm bg-neutral-950/40 border border-white/10 flex items-center justify-between">
              <div>
                <span className="block text-[9px] text-neutral-500 uppercase font-extrabold tracking-widest">Property Director</span>
                <span className="text-sm font-bold text-white uppercase tracking-wider">Dewa Dewanda, S.Ak</span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">"Wujudkan tanpa khawatir."</span>
            </div>
          </div>

          {/* Right Lead Submission Card */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-950/90 backdrop-blur-md rounded-sm p-6 sm:p-10 border border-white/10 shadow-2xl relative">
              {/* Gold glow top border strip */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                  >
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold font-sans text-white uppercase tracking-wider">Pilih Jenis Layanan Prioritas Anda</h3>
                      <p className="text-xs text-neutral-400">Pilih layanan untuk menyesuaikan formulir data otomatis:</p>
                    </div>

                    {/* Service Type Tab Buttons */}
                    <div className="grid grid-cols-2 gap-3 p-1 rounded-sm bg-neutral-900 border border-white/5">
                      <button
                        type="button"
                        onClick={() => handleServiceTypeChange('general_consultation')}
                        className={`py-3.5 px-3 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          formData.serviceType === 'general_consultation'
                            ? 'bg-neutral-950 text-gold-400 border border-gold-400/20'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Sparkles size={13} />
                        <span>Konsultasi DP 0%</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleServiceTypeChange('survey_booking')}
                        className={`py-3.5 px-3 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          formData.serviceType === 'survey_booking'
                            ? 'bg-neutral-950 text-gold-400 border border-gold-400/20'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Calendar size={13} />
                        <span>Kunjungan Survey Fisik</span>
                      </button>
                    </div>

                    {/* Standard Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                          <User size={12} className="text-gold-400" />
                          <span>Nama Lengkap *</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Contoh: Rian Gunawan"
                          className="w-full bg-neutral-905 border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-all font-medium"
                        />
                      </div>

                      {/* WhatsApp input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                          <Phone size={12} className="text-gold-400" />
                          <span>No. WhatsApp Aktif *</span>
                        </label>
                        <input
                          type="tel"
                          name="whatsapp"
                          required
                          value={formData.whatsapp}
                          onChange={handleInputChange}
                          placeholder="Contoh: 081234567890"
                          className="w-full bg-neutral-905 border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-all font-medium"
                        />
                      </div>
                    </div>

                    {/* Location interest */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                        <MapPin size={12} className="text-gold-400" />
                        <span>Lokasi Yang Diminati</span>
                      </label>
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full bg-neutral-905 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-all h-[42px] cursor-pointer"
                      >
                        <option value="">-- Hubungi Saya Untuk Semua Lokasi --</option>
                        {LOCATIONS.filter(l => l !== 'Semua Lokasi').map(loc => (
                          <option key={loc} value={loc} className="bg-neutral-950">{loc}</option>
                        ))}
                      </select>

                      {/* Quick click pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {LOCATIONS.filter(l => l !== 'Semua Lokasi').slice(0, 3).map(loc => (
                          <button
                            type="button"
                            key={loc}
                            onClick={() => handleQuickLocationClick(loc)}
                            className="px-2.5 py-1 rounded-sm bg-neutral-900 text-[9px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
                          >
                            + {loc.split(',')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget selection */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                        <DollarSign size={12} className="text-gold-400" />
                        <span>Estimasi Budget Pembelian</span>
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full bg-neutral-905 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-all h-[42px] cursor-pointer"
                      >
                        <option value="">-- Belum Menentukan Budget / Masih Survey --</option>
                        {budgetOptions.map(opt => (
                          <option key={opt} value={opt} className="bg-neutral-950">{opt}</option>
                        ))}
                      </select>

                      {/* Quick click pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {budgetOptions.map(opt => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => handleQuickBudgetClick(opt)}
                            className="px-2.5 py-1 rounded-sm bg-neutral-900 text-[9px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
                          >
                            + {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* DYNAMIC SURVEY FIELDS ONLY */}
                    <AnimatePresence>
                      {formData.serviceType === 'survey_booking' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4 pt-2 overflow-hidden"
                        >
                          <div className="h-px bg-white/10" />
                          <p className="text-xs font-bold text-white flex items-center gap-1 uppercase tracking-wider">
                            <Calendar size={13} className="text-gold-400" />
                            <span>Kualifikasi Jadwal Survey Fisik</span>
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Survey Date */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Pilih Tanggal Survey *</label>
                              <input
                                type="date"
                                required
                                name="surveyDate"
                                value={formData.surveyDate}
                                onChange={handleInputChange}
                                className="w-full bg-neutral-900 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 cursor-pointer text-left font-medium"
                              />
                            </div>

                            {/* Survey Time */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Pilih Waktu Survey *</label>
                              <input
                                type="time"
                                required
                                name="surveyTime"
                                value={formData.surveyTime}
                                onChange={handleInputChange}
                                className="w-full bg-neutral-900 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 cursor-pointer font-medium"
                              />
                            </div>
                          </div>

                          {/* Property Pre-filled Info Block */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Pilihan Nama Unit / Cluster (Opsional)</label>
                            <input
                              type="text"
                              name="propertyName"
                              value={formData.propertyName}
                              onChange={handleInputChange}
                              placeholder="Ketik nama properti (e.g. Dewanda Smart-Cluster)"
                              className="w-full bg-neutral-900 border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 font-medium"
                            />
                            {prefilledProperty && (
                              <p className="text-[9px] text-gold-400 uppercase tracking-wider font-bold">Tergabung otomatis berdasarkan unit yang Anda lihat sebelumnya.</p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit button with loader */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold-400 hover:bg-gold-550 text-neutral-950 font-extrabold text-[10px] py-4 px-4 rounded-sm hover:shadow-gold-400/20 uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border border-gold-400/20 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw size={14} className="animate-spin text-neutral-950" />
                          <span>MEMPROSES PENDAFTARAN...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} className="text-neutral-950" />
                          <span>KIRIM FORMULIR & WHATSAPP</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Success Frame */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-sm bg-gold-400/10 border border-gold-400 flex items-center justify-center text-gold-400 mb-2 rotate-45">
                      <CheckCircle2 size={30} className="-rotate-45" />
                    </div>

                    <div className="space-y-2 pt-2">
                      <h3 className="font-sans text-xl font-bold text-white uppercase tracking-wider">Formulir Sukses Dikirim!</h3>
                      <p className="text-xs text-neutral-400 max-w-md mx-auto">
                        Terima kasih, <strong>{formData.name}</strong>. Tim prioritas Dewanda Property telah merekam rincian data Anda secara aman di database utama kami.
                      </p>
                    </div>

                    <div className="bg-neutral-900 border border-white/10 p-5 rounded-sm text-left max-w-sm w-full space-y-2">
                      <p className="text-[9px] text-neutral-500 uppercase tracking-widest font-extrabold text-center">Status Rekaman Lead</p>
                      <div className="h-px bg-white/5 my-1.5" />
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400">Program:</span>
                        <span className="text-white font-semibold uppercase tracking-wider">{formData.serviceType === 'survey_booking' ? 'Booking Survey Wisata' : 'Konsultasi DP 0%'}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400">Lokasi:</span>
                        <span className="text-white font-semibold uppercase tracking-wider">{formData.location || 'Semua Area'}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400">Budget:</span>
                        <span className="text-gold-400 font-bold uppercase tracking-wider">{formData.budget || 'Belum Ditentukan'}</span>
                      </div>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 animate-ping" />
                        <span className="text-[10px] text-green-400 font-extrabold uppercase tracking-wide">Mengarahkan Anda ke WhatsApp Agen Utama...</span>
                      </div>

                      <div className="flex justify-center gap-3">
                        <button
                          onClick={resetFormState}
                          className="py-2.5 px-6 rounded-sm bg-neutral-900 hover:bg-neutral-850 text-white text-[10px] font-bold uppercase tracking-widest border border-white/10 transition-colors cursor-pointer"
                        >
                          Daftar Lagi
                        </button>
                        <a
                          href={`https://api.whatsapp.com/send?phone=6282114674720`}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2.5 px-6 rounded-sm bg-gold-400 text-neutral-950 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5"
                        >
                          <span>Kirim WhatsApp Manual</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
