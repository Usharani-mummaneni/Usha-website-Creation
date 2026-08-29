import React from 'react';
import { SACRED_FESTIVALS } from '../data/festivals';
import { Calendar, Sparkles, MapPin, ArrowRight, Flame } from 'lucide-react';

interface FestivalsViewProps {
  onPlanTripForFestival: (festivalName: string) => void;
}

export const FestivalsView: React.FC<FestivalsViewProps> = ({ onPlanTripForFestival }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020]/30 border border-[#ffb3b5]/30 text-[#ffdada] text-xs font-['Geist'] font-semibold uppercase tracking-widest">
          <Calendar className="w-3.5 h-3.5 text-[#e9c349]" />
          Vedic Calendar & Sacred Muhurats
        </div>

        <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-semibold text-[#e4e2de]">
          Sacred Festivals of Bharat
        </h1>

        <p className="font-['Geist'] text-base text-[#e0bfbf] leading-relaxed">
          Witness millions of glowing earthen diyas on the Varanasi ghats, royal Shahi Snana at Kumbh, and grand chariot processions at Puri. Discover key festival dates, sacred rituals, and ideal vantage locations.
        </p>
      </div>

      {/* Festivals List */}
      <div className="space-y-8">
        {SACRED_FESTIVALS.map((fest) => (
          <div
            key={fest.id}
            className="bg-[#1b1c1a] rounded-3xl border border-[#584141]/20 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 hover:border-[#ffdada]/30 transition-all duration-300"
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
              <img
                src={fest.image}
                alt={fest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1b1c1a] via-[#1b1c1a]/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] font-semibold uppercase tracking-wider bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/30 shadow-md">
                  {fest.highlightBadge}
                </span>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-medium text-[#ffdada]">
                      {fest.name}
                    </h3>
                    {fest.hindiName && (
                      <span className="text-sm font-['Playfair_Display'] text-[#ffb77a]">
                        {fest.hindiName}
                      </span>
                    )}
                  </div>

                  <div className="bg-[#131412] px-4 py-2 rounded-2xl border border-[#584141]/30 text-right">
                    <span className="text-[10px] font-['Geist'] text-[#e0bfbf]/60 uppercase tracking-widest block">
                      Auspicious Date
                    </span>
                    <span className="text-xs font-['Geist'] text-[#e9c349] font-bold">
                      {fest.date2025}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-['Geist'] text-[#e0bfbf] leading-relaxed">
                  {fest.significance}
                </p>

                {/* Key Locations */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-['Geist'] text-[#ffb77a] font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Prime Venues:
                  </span>
                  {fest.keyLocations.map((loc, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-['Geist'] px-2.5 py-1 rounded-lg bg-[#131412] text-[#e4e2de] border border-[#584141]/20"
                    >
                      {loc}
                    </span>
                  ))}
                </div>

                {/* Rituals list */}
                <div className="bg-[#131412] p-4 rounded-2xl border border-[#584141]/20 space-y-2">
                  <div className="text-xs font-['Geist'] font-semibold text-[#ffdada] uppercase tracking-wider flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#ffb3b5]" />
                    Essential Sacred Rituals
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-['Geist'] text-[#e0bfbf]">
                    {fest.rituals.map((r, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-1.5">
                        <span className="text-[#e9c349] mt-0.5">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => onPlanTripForFestival(fest.name)}
                  className="px-6 py-3 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center gap-2 shadow-lg shadow-[#800020]/30 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Plan Festival Yatra with AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
