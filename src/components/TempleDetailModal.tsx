import React from 'react';
import { Temple } from '../types';
import { X, Clock, MapPin, Sparkles, AlertCircle, Shirt, ShieldCheck, Heart, Flame } from 'lucide-react';

interface TempleDetailModalProps {
  temple: Temple | null;
  onClose: () => void;
  onPlanTrip: (templeName: string) => void;
  onPerformOffering?: (temple: Temple) => void;
}

export const TempleDetailModal: React.FC<TempleDetailModalProps> = ({
  temple,
  onClose,
  onPlanTrip,
  onPerformOffering,
}) => {
  if (!temple) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="bg-[#1b1c1a] border border-[#584141]/40 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-[#131412]/80 border border-[#584141]/50 text-[#e4e2de] hover:bg-[#800020] hover:text-[#ffdada] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero image header */}
        <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-t-3xl">
          <img
            src={temple.image}
            alt={temple.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b1c1a] via-[#1b1c1a]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] font-semibold tracking-wider uppercase bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/30">
                {temple.tag}
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] font-semibold tracking-wider uppercase bg-[#1f201e]/80 text-[#ffb77a] border border-[#ffb77a]/30">
                {temple.deity}
              </span>
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-[#ffdada] font-medium">
              {temple.name}
            </h2>
            <p className="text-sm font-['Geist'] text-[#e0bfbf] flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#e9c349]" />
              {temple.city}, {temple.state}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Significance */}
          <div className="bg-[#1f201e] p-5 rounded-2xl border border-[#584141]/20">
            <h4 className="text-xs font-['Geist'] font-semibold uppercase tracking-widest text-[#e9c349] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Spiritual Significance
            </h4>
            <p className="text-[15px] font-['Geist'] text-[#e4e2de] leading-relaxed">
              {temple.significance}
            </p>
          </div>

          {/* Full Lore / History */}
          <div>
            <h4 className="text-sm font-['Geist'] font-semibold uppercase tracking-widest text-[#ffdada] mb-2">
              Sacred Heritage & Architecture
            </h4>
            <p className="text-[15px] font-['Geist'] text-[#e0bfbf] leading-relaxed">
              {temple.fullHistory || temple.description}
            </p>
          </div>

          {/* Darshan & Aarti Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#131412] p-4 rounded-2xl border border-[#584141]/20">
              <div className="flex items-center gap-2 text-[#ffb77a] mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider font-['Geist']">Darshan Timings</span>
              </div>
              <p className="text-sm font-['Geist'] text-[#e4e2de] font-medium">
                {temple.darshanTimings}
              </p>
            </div>

            <div className="bg-[#131412] p-4 rounded-2xl border border-[#584141]/20">
              <div className="flex items-center gap-2 text-[#e9c349] mb-2">
                <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                <span className="text-xs font-semibold uppercase tracking-wider font-['Geist']">Daily Aarti Schedule</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {temple.aartiTimings.map((aarti, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-['Geist'] px-2.5 py-1 rounded-lg bg-[#2a2a28] text-[#e0bfbf]"
                  >
                    {aarti}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Essential Rules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-[#1f201e] p-4 rounded-2xl border border-[#584141]/20">
              <span className="material-symbols-outlined text-[#ffb3b5] text-[20px] mb-1">checkroom</span>
              <div className="text-xs font-semibold text-[#ffdada] mb-1">Dress Code</div>
              <p className="text-xs text-[#e0bfbf] leading-normal">{temple.dressCode}</p>
            </div>

            <div className="bg-[#1f201e] p-4 rounded-2xl border border-[#584141]/20">
              <span className="material-symbols-outlined text-[#e9c349] text-[20px] mb-1">accessibility_new</span>
              <div className="text-xs font-semibold text-[#ffdada] mb-1">Accessibility</div>
              <p className="text-xs text-[#e0bfbf] leading-normal">{temple.accessibility}</p>
            </div>

            <div className="bg-[#1f201e] p-4 rounded-2xl border border-[#584141]/20">
              <span className="material-symbols-outlined text-[#ffb77a] text-[20px] mb-1">restaurant</span>
              <div className="text-xs font-semibold text-[#ffdada] mb-1">Mahaprasad</div>
              <p className="text-xs text-[#e0bfbf] leading-normal">{temple.prasad}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            {onPerformOffering && (
              <button
                onClick={() => {
                  onClose();
                  onPerformOffering(temple);
                }}
                className="flex-1 py-4 bg-gradient-to-r from-[#800020] to-[#a81335] text-[#ffdada] border border-[#e9c349]/40 rounded-2xl font-['Geist'] text-xs font-semibold tracking-widest uppercase hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#800020]/40 cursor-pointer"
              >
                <Flame className="w-4 h-4 text-[#e9c349]" />
                Perform Digital Puja & Diya
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onPlanTrip(temple.name);
              }}
              className="flex-1 py-4 bg-[#1f201e] border border-[#584141]/40 text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold tracking-widest uppercase hover:bg-[#2a2a28] hover:border-[#ffb77a]/50 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#ffb77a]" />
              Include In AI Plan
            </button>

            <button
              onClick={onClose}
              className="px-6 py-4 rounded-2xl border border-[#584141]/40 text-[#e0bfbf] hover:text-[#e4e2de] hover:bg-[#2a2a28] font-['Geist'] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
