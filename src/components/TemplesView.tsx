import React, { useState } from 'react';
import { Temple } from '../types';
import { ALL_TEMPLES } from '../data/temples';
import { Search, MapPin, Clock, ArrowRight, Sparkles, Filter, Flame } from 'lucide-react';

interface TemplesViewProps {
  onOpenTempleDetail: (temple: Temple) => void;
  onPlanForTemple: (templeName: string) => void;
  onPerformOffering?: (temple: Temple) => void;
}

export const TemplesView: React.FC<TemplesViewProps> = ({
  onOpenTempleDetail,
  onPlanForTemple,
  onPerformOffering,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCircuit, setSelectedCircuit] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');

  const circuits = ['All', 'Jyotirlinga', 'Char Dham', 'Shaktipeeth', 'Divya Desam', 'Ancient Shrine'];
  const states = ['All', 'Uttar Pradesh', 'Uttarakhand', 'Tamil Nadu', 'Andhra Pradesh', 'Odisha', 'Madhya Pradesh'];

  const filteredTemples = ALL_TEMPLES.filter((temple) => {
    const matchesSearch =
      temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.deity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.tag.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCircuit =
      selectedCircuit === 'All' || temple.circuit === selectedCircuit || temple.tag.includes(selectedCircuit);

    const matchesState = selectedState === 'All' || temple.state === selectedState;

    return matchesSearch && matchesCircuit && matchesState;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020]/30 border border-[#ffb3b5]/30 text-[#ffdada] text-xs font-['Geist'] font-semibold uppercase tracking-widest">
          <span className="material-symbols-outlined text-[16px] text-[#e9c349]">temple_hindu</span>
          Sacred Directory
        </div>

        <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-semibold text-[#e4e2de]">
          Sanctuaries & Shrines of Bharat
        </h1>

        <p className="font-['Geist'] text-base text-[#e0bfbf] leading-relaxed">
          Explore the holy abodes of Shiva, Vishnu, and the Divine Mother. Check official darshan timings, dress codes, aarti schedules, and spiritual legends.
        </p>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-[#1b1c1a] p-6 rounded-3xl border border-[#584141]/20 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#e0bfbf]/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search temple name, deity (e.g. Shiva, Hanuman), city, or shrine..."
              className="w-full bg-[#131412] border border-[#584141]/40 rounded-xl pl-11 pr-4 py-3 text-sm text-[#e4e2de] placeholder-[#e0bfbf]/40 focus:outline-none focus:border-[#ffdada] font-['Geist']"
            />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-[#131412] border border-[#584141]/40 rounded-xl px-4 py-3 text-xs text-[#e4e2de] focus:outline-none font-['Geist'] font-medium"
            >
              {states.map((st) => (
                <option key={st} value={st}>
                  {st === 'All' ? 'All States' : st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Circuit Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1">
          <span className="text-xs font-['Geist'] text-[#e0bfbf]/60 uppercase tracking-widest font-semibold mr-1 shrink-0">
            Circuit:
          </span>
          {circuits.map((circ) => (
            <button
              key={circ}
              onClick={() => setSelectedCircuit(circ)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-['Geist'] font-semibold whitespace-nowrap transition-colors ${
                selectedCircuit === circ
                  ? 'bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/40 shadow-sm'
                  : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
              }`}
            >
              {circ === 'All' ? 'All Shrines' : circ}
            </button>
          ))}
        </div>
      </div>

      {/* Temples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemples.map((temple) => (
          <div
            key={temple.id}
            onClick={() => onOpenTempleDetail(temple)}
            className="bg-[#1b1c1a] rounded-3xl overflow-hidden border border-[#584141]/20 hover:border-[#ffdada]/40 transition-all duration-300 group cursor-pointer shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={temple.image}
                  alt={temple.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b1c1a] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] font-semibold tracking-wider uppercase bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/30">
                    {temple.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-['Geist'] text-[#ffdada]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#e9c349]" />
                    {temple.city}, {temple.state}
                  </span>
                  {temple.rating && (
                    <span className="text-[#ffb77a] font-semibold">★ {temple.rating}</span>
                  )}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="text-[11px] font-['Geist'] font-semibold text-[#ffb77a] uppercase tracking-wider">
                  {temple.deity}
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl font-medium text-[#ffdada] group-hover:text-[#ffb3b5] transition-colors">
                  {temple.name}
                </h3>
                <p className="font-['Geist'] text-xs text-[#e0bfbf] line-clamp-2 leading-relaxed">
                  {temple.description}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-['Geist'] text-[#e0bfbf]/70">
                  <Clock className="w-3.5 h-3.5 text-[#e9c349]" />
                  <span className="truncate">{temple.darshanTimings}</span>
                </div>
              </div>
            </div>

            <div className="p-5 pt-3 border-t border-[#584141]/20 mt-2 flex items-center justify-between text-xs font-['Geist']">
              <span className="text-[#ffdada] group-hover:text-[#ffb3b5] transition-colors font-medium flex items-center gap-1">
                <span>Sacred Details</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#e9c349]" />
              </span>

              {onPerformOffering && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPerformOffering(temple);
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#800020]/60 hover:bg-[#800020] border border-[#ffb3b5]/40 text-[#ffdada] hover:text-white text-[11px] font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-[#e9c349]" />
                  <span>Digital Puja</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredTemples.length === 0 && (
        <div className="text-center py-20 bg-[#1b1c1a] rounded-3xl border border-[#584141]/20 space-y-3">
          <p className="text-base font-['Playfair_Display'] text-[#ffdada]">
            No sacred shrines found matching your filter criteria.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCircuit('All');
              setSelectedState('All');
            }}
            className="text-xs font-['Geist'] text-[#e9c349] font-semibold uppercase tracking-wider hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
