import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Bed, Bath, Maximize, Car, Phone, Eye, X, CheckSquare, Sparkles, Shield, Calendar } from 'lucide-react';
import { Property } from '../types';
import { PROPERTIES, LOCATIONS, BUDGET_RANGES } from '../data';

interface FeaturedListingProps {
  onSelectPropertySurvey: (propertyName: string) => void;
  onOpenWhatsAppContact: (propertyName: string) => void;
}

export default function FeaturedListing({ onSelectPropertySurvey, onOpenWhatsAppContact }: FeaturedListingProps) {
  // Navigation filters
  const [selectedLocation, setSelectedLocation] = useState('Semua Lokasi');
  const [selectedBudget, setSelectedBudget] = useState(0); // 0 means any budget
  const [dpZeroOnly, setDpZeroOnly] = useState(false);
  const [activeTabType, setActiveTabType] = useState('All');

  // Modal State
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [modalActiveTab, setModalActiveTab] = useState<'info' | 'amenities' | 'KPR'>('info');

  const propertyTypes = ['All', 'Minimalist', 'Cluster', 'Strategic', 'Investment'];
  const propertyTypeLabels: Record<string, string> = {
    'All': 'Semua Rumah',
    'Minimalist': 'Minimalis modern',
    'Cluster': 'Smart Cluster',
    'Strategic': 'Dekat Kota',
    'Investment': 'Terbaik Investor'
  };

  // Filter Logic
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(prop => {
      // Location Filter
      if (selectedLocation !== 'Semua Lokasi' && prop.location !== selectedLocation) {
        return false;
      }
      // Budget Filter
      if (selectedBudget > 0) {
        if (selectedBudget === 999900000000) {
          if (prop.numericPrice < 2000000000) return false;
        } else {
          // If the budget matches the range: e.g. Max budget is 1.2M, if selectedBudget = 1.5M, we check if it falls under 1.5M
          // Specifically handles: under 1M, under 1.5M, under 2M
          if (prop.numericPrice > selectedBudget) return false;
        }
      }
      // DP 0 Program Filter
      if (dpZeroOnly && !prop.isPromoDP0) {
        return false;
      }
      // Property Category Filter
      if (activeTabType !== 'All' && prop.type !== activeTabType) {
        return false;
      }

      return true;
    });
  }, [selectedLocation, selectedBudget, dpZeroOnly, activeTabType]);

  const handleBookingClickInModal = (propName: string) => {
    setSelectedProperty(null);
    onSelectPropertySurvey(propName);
  };

  return (
    <section id="listings" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Visual Ambient Gold Halo */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-gold-400/5 rotate-45 border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            EKSKLUSIF GALERI LISTING
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase">
            Pilihan Rumah Baru Terbaik Saat Ini
          </h2>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto" />
          <p className="text-sm text-neutral-400 font-light max-w-xl mx-auto">
            Jelajahi koleksi terpadu properti eksklusif kami dengan program bebas modal awal DP 0% dan garansi lokasi prima.
          </p>
        </div>

        {/* Dynamic Filters Panel */}
        <div className="bg-neutral-900/50 backdrop-blur-md rounded-sm p-6 border border-white/10 shadow-xl mb-12 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* Location Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Pilih-Lokasi</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-neutral-950 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-all cursor-pointer"
              >
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc} className="bg-neutral-900">{loc}</option>
                ))}
              </select>
            </div>

            {/* Budget Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Budget Maksimal</label>
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(Number(e.target.value))}
                className="w-full bg-neutral-950 border border-white/10 rounded-sm px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-400 transition-all cursor-pointer"
              >
                {BUDGET_RANGES.map(range => (
                  <option key={range.value} value={range.value} className="bg-neutral-900">{range.label}</option>
                ))}
              </select>
            </div>

            {/* DP 0 Checkbox */}
            <div className="flex items-center h-12">
              <label className="relative flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={dpZeroOnly}
                  onChange={(e) => setDpZeroOnly(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-5 h-5 bg-neutral-950 border border-white/10 peer-checked:border-gold-400 peer-checked:bg-gold-400 rounded-sm flex items-center justify-center transition-all">
                  {dpZeroOnly && <CheckSquare size={14} className="text-neutral-950 font-extrabold stroke-[3]" />}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 peer-checked:text-white transition-colors">
                  Khusus Program DP 0%
                </span>
              </label>
            </div>
          </div>

          {/* Tab Categories */}
          <div className="border-t border-white/10 pt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveTabType(type)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all duration-300 cursor-pointer ${
                  activeTabType === type
                    ? 'bg-gold-500 text-white'
                    : 'bg-neutral-950 text-neutral-400 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {propertyTypeLabels[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Listings Grid */}
        <div className="min-h-[400px]">
          {filteredProperties.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center border border-dashed border-white/10 rounded-sm bg-neutral-900/40"
            >
              <p className="text-neutral-400 text-sm">Tidak ada listing yang cocok dengan kriteria filter Anda.</p>
              <button
                onClick={() => {
                  setSelectedLocation('Semua Lokasi');
                  setSelectedBudget(0);
                  setDpZeroOnly(false);
                  setActiveTabType('All');
                }}
                className="mt-4 text-xs font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest cursor-pointer"
              >
                Reset Semua Filter Kelola
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((prop) => (
                  <motion.div
                    layout
                    key={prop.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="group bg-neutral-900 rounded-sm overflow-hidden border border-white/5 hover:border-gold-400/50 flex flex-col h-full transition-all duration-500"
                  >
                    {/* Visual Media Wrapper */}
                    <div className="relative h-64 overflow-hidden bg-neutral-950">
                      <img
                        src={prop.imageUrl}
                        alt={prop.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out select-none"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Badge Layers */}
                      <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                        {prop.isPromoDP0 && (
                          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-gold-400 text-neutral-950 rounded-sm">
                            DP 0% PROMO
                          </span>
                        )}
                        {prop.isHotDeal && (
                          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-red-600 text-white rounded-sm">
                            HOT DEAL
                          </span>
                        )}
                      </div>

                      {/* Location Badge */}
                      <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded-sm bg-neutral-950/80 backdrop-blur-sm border border-white/10 flex items-center gap-1.5">
                        <MapPin size={12} className="text-gold-400" />
                        <span className="text-[10px] font-medium text-neutral-300 tracking-wide uppercase">
                          {prop.location.split(',')[0]}
                        </span>
                      </div>
                    </div>

                    {/* Meta Card Details */}
                    <div className="p-6 flex flex-col flex-grow gap-4">
                      <div className="space-y-1.5 flex-grow">
                        <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white group-hover:text-gold-400 transition-colors">
                          {prop.name}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed font-light line-clamp-2">
                          {prop.description}
                        </p>
                      </div>

                      {/* House Specifications */}
                      <div className="grid grid-cols-4 py-3 border-y border-white/5 text-center text-neutral-400">
                        <div className="flex flex-col items-center">
                          <Bed size={14} className="text-gold-400/80 mb-1" />
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">{prop.beds} Bed</span>
                        </div>
                        <div className="flex flex-col items-center border-l border-white/5">
                          <Bath size={14} className="text-gold-400/80 mb-1" />
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">{prop.baths} Bath</span>
                        </div>
                        <div className="flex flex-col items-center border-l border-white/5">
                          <Maximize size={14} className="text-gold-400/80 mb-1" />
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">{prop.sqft} m²</span>
                        </div>
                        <div className="flex flex-col items-center border-l border-white/5">
                          <Car size={14} className="text-gold-400/80 mb-1" />
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">{prop.carport} Car</span>
                        </div>
                      </div>

                      {/* Price / Estimated installment block */}
                      <div className="flex justify-between items-end">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider block">Harga Mulai</span>
                          <span className="text-sm font-extrabold text-gold-400 leading-tight">
                            {prop.price}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] uppercase text-neutral-500 tracking-wider block">Est. Cicilan</span>
                          <span className="text-xs font-bold text-white leading-tight">
                            {prop.cicilanEstimasi.replace(' Juta / bulan', ' Jt/bln')}
                          </span>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          onClick={() => setSelectedProperty(prop)}
                          className="py-2.5 px-3 rounded-sm bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold uppercase tracking-widest border border-white/5 hover:border-gold-400/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Eye size={12} />
                          <span>Lihat Detail</span>
                        </button>
                        <button
                          onClick={() => onOpenWhatsAppContact(prop.name)}
                          className="py-2.5 px-3 rounded-sm bg-gold-400 hover:bg-gold-500 text-neutral-950 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Phone size={12} />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Modal: Property Detail slide drawer overlay */}
        <AnimatePresence>
          {selectedProperty && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="w-full max-w-4xl bg-neutral-900 border border-white/10 rounded-sm overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
              >
                {/* Modal Visual Media */}
                <div className="w-full md:w-1/2 relative h-48 md:h-auto bg-neutral-950">
                  <img
                    src={selectedProperty.imageUrl}
                    alt={selectedProperty.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Promo Info */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    {selectedProperty.isPromoDP0 && (
                      <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-gold-400 text-neutral-950 rounded-sm">
                        PROMO DP 0% AKTIF
                      </span>
                    )}
                  </div>

                  {/* Absolute gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent md:hidden" />
                </div>

                {/* Modal Detail Side */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto no-scrollbar justify-between">
                  {/* Close and Title Row */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-gold-400 tracking-widest uppercase block mb-1">
                          {selectedProperty.location}
                        </span>
                        <h3 className="font-sans text-xl font-bold uppercase tracking-wider text-white leading-tight">
                          {selectedProperty.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedProperty(null)}
                        className="p-1.5 rounded-sm bg-neutral-800 text-neutral-400 hover:text-white border border-white/5 cursor-pointer shrink-0"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Tab Selection */}
                    <div className="flex border-b border-white/10">
                      <button
                        onClick={() => setModalActiveTab('info')}
                        className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-widest relative cursor-pointer ${
                          modalActiveTab === 'info' ? 'text-gold-400' : 'text-neutral-400'
                        }`}
                      >
                        Informasi
                        {modalActiveTab === 'info' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />}
                      </button>
                      <button
                        onClick={() => setModalActiveTab('amenities')}
                        className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-widest relative cursor-pointer ${
                          modalActiveTab === 'amenities' ? 'text-gold-400' : 'text-neutral-400'
                        }`}
                      >
                        Fasilitas
                        {modalActiveTab === 'amenities' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />}
                      </button>
                      <button
                        onClick={() => setModalActiveTab('KPR')}
                        className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-widest relative cursor-pointer ${
                          modalActiveTab === 'KPR' ? 'text-gold-400' : 'text-neutral-400'
                        }`}
                      >
                        Skema KPR
                        {modalActiveTab === 'KPR' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />}
                      </button>
                    </div>

                    {/* Tab Contents */}
                    <div className="min-h-[160px] pt-2">
                      {modalActiveTab === 'info' && (
                        <div className="space-y-4">
                          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                            {selectedProperty.detailedDescription}
                          </p>
                          
                          {/* Main specs inside modal */}
                          <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="flex items-center gap-2.5 text-xs text-neutral-350">
                              <CheckSquare size={14} className="text-gold-400" />
                              <span>Luas Bangunan: <strong>{selectedProperty.sqft} m²</strong></span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-neutral-350">
                              <CheckSquare size={14} className="text-gold-400" />
                              <span>Luas Tanah: <strong>{selectedProperty.landSqft} m²</strong></span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-neutral-350">
                              <CheckSquare size={14} className="text-gold-400" />
                              <span>Sertifikat Kepemilikan:  <strong>Kategori SHM</strong></span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-neutral-350">
                              <CheckSquare size={14} className="text-gold-400" />
                              <span>Daya Listrik: <strong>2200 VA / Smart Meter</strong></span>
                            </div>
                          </div>
                        </div>
                      )}

                      {modalActiveTab === 'amenities' && (
                        <div className="space-y-3">
                          <p className="text-xs text-neutral-400">Keunggulan strategis & fasilitas klaster penunjang:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {selectedProperty.amenities.map(amen => (
                              <div key={amen} className="flex items-center gap-2 px-3 py-2 rounded-sm bg-neutral-950/40 border border-white/5 text-xs text-neutral-200">
                                <Sparkles size={12} className="text-gold-400" />
                                <span>{amen}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {modalActiveTab === 'KPR' && (
                        <div className="space-y-4 rounded-sm bg-neutral-950/40 p-4 border border-white/5">
                          <div className="flex items-center gap-2.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                            <Shield size={16} />
                            <span>Kalkulasi Struktur KPR Spesial</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 pt-1">
                            <div>
                              <span className="text-[10px] text-neutral-500 block uppercase font-bold tracking-wider">Uang Muka (DP)</span>
                              <span className="text-sm font-bold text-white">0% (S&K Berlaku)</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-neutral-500 block uppercase font-bold tracking-wider">Suku Bunga Est.</span>
                              <span className="text-sm font-bold text-green-500">Mulai 3.5% Fixed</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-neutral-500 block uppercase font-bold tracking-wider">Estimasi Cicilan</span>
                              <span className="text-sm font-bold text-gold-400">{selectedProperty.cicilanEstimasi}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-neutral-500 block uppercase font-bold tracking-wider">Pilihan Tenor KPR</span>
                              <span className="text-sm font-bold text-white">10 s/d 25 Tahun</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing and Core Actions */}
                  <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-neutral-500 block uppercase tracking-wider font-semibold">Harga Cash Keras</span>
                        <span className="text-2xl font-sans font-extrabold text-gold-400">{selectedProperty.price}</span>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-[10px] text-neutral-500 block uppercase tracking-wider font-semibold">Promo Akademis</span>
                        <span className="text-[10px] uppercase font-bold text-white py-1.5 px-2.5 rounded-sm bg-gold-400/10 border border-gold-400/20 inline-block tracking-wider">
                          Bebas Biaya SHM & AJB
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <button
                        onClick={() => handleBookingClickInModal(selectedProperty.name)}
                        className="py-3 px-4 rounded-sm bg-gold-400 hover:bg-gold-500 text-neutral-950 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Calendar size={14} />
                        <span>BOOKING SURVEY</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedProperty(null);
                          onOpenWhatsAppContact(selectedProperty.name);
                        }}
                        className="py-3 px-4 rounded-sm bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold uppercase tracking-widest border border-white/5 hover:border-gold-400/20 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Phone size={14} className="text-gold-400" />
                        <span>TANYA DETAIL WA</span>
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
