import React, { useState } from 'react';
import { Destination } from '../types';
import { X, MapPin, Navigation, Info, Clock, Sparkles } from 'lucide-react';

interface InteractiveMapModalProps {
  destination: Destination;
  onClose: () => void;
  onSelectTemple: (templeId: string) => void;
}

export const InteractiveMapModal: React.FC<InteractiveMapModalProps> = ({
  destination,
  onClose,
  onSelectTemple,
}) => {
  const [selectedPointId, setSelectedPointId] = useState<string>(
    destination.mapPoints[0]?.id || ''
  );
  const [filterType, setFilterType] = useState<'all' | 'temple' | 'ghat' | 'ashram' | 'food'>('all');

  const selectedPoint = destination.mapPoints.find((p) => p.id === selectedPointId) || destination.mapPoints[0];

  const filteredPoints = destination.mapPoints.filter(
    (p) => filterType === 'all' || p.type === filterType
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="bg-[#1b1c1a] border border-[#584141]/40 rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#584141]/30 flex items-center justify-between bg-[#131412]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#800020]/40 border border-[#ffb3b5]/30 flex items-center justify-center text-[#ffb3b5]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-['Playfair_Display'] text-2xl text-[#ffdada]">
                Sacred Topography — {destination.name}
              </h3>
              <p className="text-xs font-['Geist'] text-[#e0bfbf]">
                Interactive pilgrimage map of holy ghats, ancient temples, and sacred river crossings
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#1f201e] border border-[#584141]/50 text-[#e4e2de] hover:bg-[#800020] hover:text-[#ffdada] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="px-6 py-3 bg-[#171816] border-b border-[#584141]/20 flex flex-wrap items-center gap-2">
          <span className="text-xs font-['Geist'] text-[#e0bfbf]/70 mr-2 uppercase tracking-wider font-semibold">
            Filter Points:
          </span>
          {(['all', 'temple', 'ghat', 'ashram', 'food'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 rounded-full text-xs font-['Geist'] font-medium capitalize transition-colors ${
                filterType === type
                  ? 'bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/30'
                  : 'bg-[#1f201e] text-[#e0bfbf] hover:bg-[#2a2a28]'
              }`}
            >
              {type === 'all' ? 'All Sacred Sites' : type + 's'}
            </button>
          ))}
        </div>

        {/* Main Content: Map Visual + Info Sidebar */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[450px] overflow-hidden">
          {/* Map canvas container */}
          <div className="lg:col-span-8 relative bg-[#131412] min-h-[350px] lg:min-h-[500px] overflow-hidden">
            {/* Visual map background */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-70"
              style={{ backgroundImage: `url('${destination.mapImage}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131412] via-transparent to-[#131412]/40 pointer-events-none" />

            {/* Sacred Pins Overlay */}
            {filteredPoints.map((point) => {
              const isSelected = selectedPoint?.id === point.id;
              return (
                <button
                  key={point.id}
                  onClick={() => setSelectedPointId(point.id)}
                  style={{ left: `${point.coords.x}%`, top: `${point.coords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group transition-all duration-300 ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                >
                  <div
                    className={`px-2.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl transition-all ${
                      isSelected
                        ? 'bg-[#800020] border-2 border-[#ffdada] text-[#ffdada] shadow-red-950/80 ring-4 ring-[#800020]/40'
                        : point.type === 'temple'
                        ? 'bg-[#1b1c1a] border border-[#e9c349] text-[#e9c349]'
                        : point.type === 'ghat'
                        ? 'bg-[#1b1c1a] border border-[#ffb77a] text-[#ffb77a]'
                        : 'bg-[#1b1c1a] border border-[#e0bfbf] text-[#e0bfbf]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {point.type === 'temple'
                        ? 'temple_hindu'
                        : point.type === 'ghat'
                        ? 'water_drop'
                        : point.type === 'ashram'
                        ? 'self_improvement'
                        : 'restaurant'}
                    </span>
                    <span className="text-[11px] font-['Geist'] font-semibold whitespace-nowrap hidden sm:inline">
                      {point.name}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Map Legend */}
            <div className="absolute bottom-4 left-4 bg-[#131412]/90 backdrop-blur-md p-3 rounded-2xl border border-[#584141]/30 flex items-center gap-4 text-xs font-['Geist'] text-[#e0bfbf]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e9c349]" />
                Temples
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffb77a]" />
                Ghats
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffb3b5]" />
                Heritage / Food
              </div>
            </div>
          </div>

          {/* Point Detail Sidebar */}
          <div className="lg:col-span-4 bg-[#1b1c1a] p-6 border-t lg:border-t-0 lg:border-l border-[#584141]/30 flex flex-col justify-between overflow-y-auto">
            {selectedPoint ? (
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] uppercase tracking-widest font-semibold bg-[#800020]/40 text-[#ffdada] border border-[#ffb3b5]/30">
                    {selectedPoint.type}
                  </span>
                  {selectedPoint.timing && (
                    <span className="text-xs font-['Geist'] text-[#ffb77a] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {selectedPoint.timing}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-['Playfair_Display'] text-2xl text-[#e4e2de] mb-2 font-medium">
                    {selectedPoint.name}
                  </h4>
                  <p className="text-sm font-['Geist'] text-[#e0bfbf] leading-relaxed">
                    {selectedPoint.description}
                  </p>
                </div>

                <div className="bg-[#131412] p-4 rounded-2xl border border-[#584141]/20 space-y-2">
                  <div className="text-xs font-semibold text-[#ffdada] font-['Geist'] uppercase tracking-wider flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#e9c349]" />
                    Pilgrim Guide
                  </div>
                  <p className="text-xs text-[#e0bfbf]/80 font-['Geist'] leading-relaxed">
                    Best accessed via heritage wooden boats from Dashashwamedh Ghat or early morning walking parikrama along the sacred stone stairs.
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-[#e0bfbf]">
                Select any point on the map to view pilgrim lore and darshan guidance.
              </div>
            )}

            <div className="pt-6 space-y-3">
              <button
                onClick={() => {
                  onClose();
                  // navigate or open details
                }}
                className="w-full py-3.5 rounded-xl bg-[#800020] text-[#ffdada] font-['Geist'] text-xs font-semibold tracking-wider uppercase hover:bg-[#ffb3b5] hover:text-[#680018] transition-colors flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Add Waypoint To Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
