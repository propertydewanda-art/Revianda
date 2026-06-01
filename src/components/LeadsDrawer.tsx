import { motion, AnimatePresence } from 'motion/react';
import { X, User, Phone, MapPin, DollarSign, Calendar, Clock, Sparkles, Trash2, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { LeadSubmission } from '../types';

interface LeadsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadSubmission[];
  onUpdateStatus: (id: string, nextStatus: 'Baru' | 'Dihubungi' | 'Closing') => void;
  onClearLeads: () => void;
}

export default function LeadsDrawer({ isOpen, onClose, leads, onUpdateStatus, onClearLeads }: LeadsDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-sm"
          />

          {/* Drawer Body Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-neutral-900 border-l border-white/10 shadow-2xl flex flex-col justify-between"
          >
            {/* Header Content */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-neutral-950/30">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-sm bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400">
                  <Award size={16} />
                </div>
                <div>
                  <h3 className="font-sans text-xs uppercase tracking-widest font-extrabold text-white">Leads & Survey Console</h3>
                  <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-bold">Rekaman Leads Tersimpan (Local DB)</p>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="p-1.5 rounded-sm bg-neutral-950 text-neutral-400 hover:text-white border border-white/10 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Main Lead Elements Container (Scroller) */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 no-scrollbar">
              {leads.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-3">
                  <div className="w-12 h-12 rounded-sm border border-white/5 flex items-center justify-center text-neutral-600">
                    <Trash2 size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider font-extrabold text-neutral-400">Belum Ada Lead Tersimpan</p>
                    <p className="text-xs text-neutral-500 max-w-xs font-light">Submisi dari Formulir Survey / Konsultasi akan langsung direkam dan ditampilkan di sini.</p>
                  </div>
                </div>
              ) : (
                leads.map((lead) => {
                  return (
                    <div
                      key={lead.id}
                      className="p-5 rounded-sm bg-neutral-950/50 border border-white/5 relative hover:border-gold-400/20 transition-all duration-300 space-y-3.5 group"
                    >
                      {/* Top bar with types */}
                      <div className="flex justify-between items-center">
                        <span className={`px-2 py-0.5 rounded-sm text-[8px] font-extrabold uppercase tracking-widest ${
                          lead.type === 'survey_booking' 
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
                            : 'bg-gold-500/10 text-gold-400 border border-gold-400/20'
                        }`}>
                          {lead.type === 'survey_booking' ? '🎯 Survey Booking' : '✨ Konsultasi KPR'}
                        </span>

                        {/* Status controllers */}
                        <div className="flex gap-1">
                          {(['Baru', 'Dihubungi', 'Closing'] as const).map((status) => (
                            <button
                              key={status}
                              onClick={() => onUpdateStatus(lead.id, status)}
                              className={`px-1.5 py-0.5 rounded-sm text-[8px] font-extrabold uppercase tracking-widest cursor-pointer transition-all ${
                                lead.status === status
                                  ? status === 'Closing' 
                                    ? 'bg-emerald-500 text-neutral-950' 
                                    : status === 'Dihubungi' 
                                      ? 'bg-blue-500 text-white' 
                                      : 'bg-gold-400 text-neutral-950'
                                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-white/5'
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Client Details block */}
                      <div className="space-y-2 text-left">
                        <div className="flex items-center gap-2">
                          <User size={14} className="text-gold-400" />
                          <span className="text-xs uppercase font-extrabold tracking-wider text-white">{lead.name}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1.5 text-neutral-400 font-medium">
                            <Phone size={11} className="text-neutral-500" />
                            <span className="line-clamp-1">{lead.whatsapp}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-neutral-400 font-medium">
                            <MapPin size={11} className="text-neutral-500" />
                            <span className="line-clamp-1">{lead.location}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-neutral-400 pt-0.5">
                          <DollarSign size={12} className="text-gold-400 text-left" />
                          <span className="uppercase tracking-wider text-[10px]">Budget: <strong className="text-white">{lead.budget}</strong></span>
                        </div>
                      </div>

                      {/* Survey-specific detail block */}
                      {lead.type === 'survey_booking' && (
                        <div className="p-3 rounded-sm border border-white/10 bg-neutral-900 text-xs space-y-1.5 text-left">
                          <div className="flex justify-between font-semibold">
                            <span className="text-neutral-500 uppercase tracking-widest text-[9px]">Unit Terpilih:</span>
                            <span className="text-amber-400 uppercase tracking-widest text-[9px] font-bold">{lead.propertyName || 'Pilihan Bebas'}</span>
                          </div>
                          <div className="flex items-center gap-4 text-neutral-300 text-[10px] pt-1 border-t border-white/5">
                            <div className="flex items-center gap-1">
                              <Calendar size={11} className="text-gold-400" />
                              <span>{lead.surveyDate}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock size={11} className="text-gold-400" />
                              <span>{lead.surveyTime}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Footer Info line */}
                      <div className="text-[9px] uppercase tracking-widest font-extrabold text-neutral-500 pt-1.5 border-t border-white/5 flex justify-between">
                        <span>Waktu Submisi:</span>
                        <span>{new Date(lead.timestamp).toLocaleTimeString('id-ID')} - {new Date(lead.timestamp).toLocaleDateString('id-ID')}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Clear Trigger */}
            {leads.length > 0 && (
              <div className="p-4 border-t border-white/5 bg-neutral-950/40 flex gap-3">
                <button
                  onClick={onClearLeads}
                  className="w-full py-3 rounded-sm bg-red-950 hover:bg-red-900 text-red-400 border border-red-500/10 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>HAPUS SELURUH REKAMAN LEADS</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
