import React, { useState } from 'react';
import { Destination, Temple, NavPage } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { ArrowRight, MapPin, Sparkles, Sun, Check, ExternalLink, Flame } from 'lucide-react';

interface ExploreViewProps {
  destination: Destination;
  onSelectDestination: (id: string) => void;
  onOpenTempleDetail: (temple: Temple) => void;
  onOpenAiPlanner: () => void;
  onOpenMapModal: () => void;
  onNavigate: (page: NavPage) => void;
  onPerformOffering?: (temple: Temple) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  destination,
  onSelectDestination,
  onOpenTempleDetail,
  onOpenAiPlanner,
  onOpenMapModal,
  onNavigate,
  onPerformOffering,
}) => {
  const [activeDay, setActiveDay] = useState<number>(1);

  const currentItineraryDay =
    destination.itinerary.find((d) => d.dayNumber === activeDay) ||
    destination.itinerary[0];

  return (
    <div className="flex flex-col w-full relative">
      {/* Hero Section */}
      <div className="relative w-full h-[82vh] min-h-[620px] flex items-end pb-[100px] lg:pb-[120px] px-5 sm:px-8 lg:px-16 -mt-20 pt-20 overflow-hidden group">
        {/* Cinematic Background Image with Zoom on Hover */}
        <div
          className="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-1000 ease-in-out group-hover:scale-105"
          style={{ backgroundImage: `url('${destination.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131412] via-[#131412]/60 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl space-y-6">
          {/* Location Tag */}
          <div className="flex items-center gap-3">
            <span className="w-12 h-[1px] bg-[#e9c349]" />
            <span className="font-['Geist'] text-[12px] font-semibold text-[#e9c349] uppercase tracking-[0.2em]">
              {destination.state}, {destination.country}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-[64px] font-bold text-[#e4e2de] drop-shadow-lg leading-[1.1] tracking-[-0.02em]">
            {destination.name}
            <span className="block text-[#ffdada] mt-2 font-medium">
              {destination.subtitle}
            </span>
          </h1>

          {/* Description */}
          <p className="font-['Geist'] text-[17px] sm:text-[18px] text-[#e0bfbf] max-w-2xl leading-relaxed">
            {destination.description}
          </p>

          {/* Badges & Destination Switcher */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <div className="flex items-center gap-2 bg-[#1f201e]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#584141]/30">
              <span className="material-symbols-outlined text-[#e9c349] text-[18px]">wb_sunny</span>
              <span className="font-['Geist'] text-[12px] font-semibold text-[#e4e2de] uppercase tracking-wider">
                BEST TIME: {destination.bestTime}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-[#1f201e]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#584141]/30">
              <span className="material-symbols-outlined text-[#e9c349] text-[18px]">temple_hindu</span>
              <span className="font-['Geist'] text-[12px] font-semibold text-[#e4e2de] uppercase tracking-wider">
                {destination.templeCount}
              </span>
            </div>

            {/* Quick destination chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
              {DESTINATIONS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => onSelectDestination(d.id)}
                  className={`px-3 py-1 rounded-full text-xs font-['Geist'] whitespace-nowrap transition-all ${
                    d.id === destination.id
                      ? 'bg-[#800020] text-[#ffdada] font-semibold border border-[#ffb3b5]/40 shadow-sm'
                      : 'bg-[#1b1c1a]/70 text-[#e0bfbf] hover:bg-[#2a2a28] border border-transparent'
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-[80px] lg:py-[120px]">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-[90px] lg:space-y-[120px]">
          {/* Section 01: Overview & Significance */}
          <section className="space-y-8 relative">
            <div className="absolute -left-12 top-0 text-[120px] font-['Playfair_Display'] text-[#2a2a28] leading-none select-none opacity-50 hidden lg:block">
              01
            </div>
            <div className="space-y-4 relative z-10">
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-[48px] font-semibold text-[#e4e2de] leading-[1.2]">
                {destination.overviewTitle}
              </h2>
              <p className="font-['Geist'] text-[17px] sm:text-[18px] text-[#e0bfbf] leading-relaxed">
                {destination.overviewText}
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 relative z-10">
              {destination.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-[#1f201e] p-6 rounded-2xl relative overflow-hidden group border border-[#584141]/20 hover:border-[#ffb77a]/40 transition-all duration-300"
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-150 opacity-15"
                    style={{ backgroundColor: feature.accentColor }}
                  />
                  <span
                    className="material-symbols-outlined text-4xl mb-4 block"
                    style={{ color: feature.accentColor }}
                  >
                    {feature.icon}
                  </span>
                  <h3 className="font-['Playfair_Display'] text-[24px] font-medium text-[#e4e2de] mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-['Geist'] text-[15px] sm:text-[16px] text-[#e0bfbf] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 02: Top Temples Bento Grid */}
          <section className="space-y-8 relative">
            <div className="absolute -left-12 top-0 text-[120px] font-['Playfair_Display'] text-[#2a2a28] leading-none select-none opacity-50 hidden lg:block">
              02
            </div>

            <div className="flex items-end justify-between relative z-10">
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-[48px] font-semibold text-[#e4e2de]">
                Sacred Sites
              </h2>
              <button
                onClick={() => onNavigate('temples')}
                className="font-['Geist'] text-[12px] font-semibold text-[#ffdada] uppercase tracking-wider hover:text-[#ffb3b5] transition-colors flex items-center gap-2 group cursor-pointer"
              >
                VIEW ALL TEMPLES
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_right_alt
                </span>
              </button>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[500px] relative z-10">
              {destination.temples[0] && (
                <div
                  onClick={() => onOpenTempleDetail(destination.temples[0])}
                  className="md:col-span-8 min-h-[340px] md:min-h-full rounded-2xl overflow-hidden relative group cursor-pointer border border-[#584141]/20 hover:border-[#ffdada]/40 transition-all shadow-xl"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${destination.temples[0].image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131412]/95 via-[#131412]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-8 w-full">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="bg-[#800020]/80 text-[#ffdada] px-3 py-1 rounded-full font-['Geist'] text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border border-[#ffb3b5]/30">
                        {destination.temples[0].tag}
                      </span>
                      {onPerformOffering && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onPerformOffering(destination.temples[0]);
                          }}
                          className="px-3 py-1 rounded-full bg-[#800020] hover:bg-[#ffb3b5] hover:text-[#680018] text-[#ffdada] border border-[#ffb3b5]/40 text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                        >
                          <Flame className="w-3 h-3 text-[#e9c349]" />
                          <span>Digital Puja</span>
                        </button>
                      )}
                    </div>
                    <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#ffdada] mb-2 font-medium">
                      {destination.temples[0].name}
                    </h3>
                    <p className="font-['Geist'] text-sm sm:text-base text-[#e0bfbf] line-clamp-2 max-w-lg">
                      {destination.temples[0].description}
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-['Geist'] text-[#e9c349] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>View darshan timings & rituals</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              )}

              {destination.temples[1] && (
                <div
                  onClick={() => onOpenTempleDetail(destination.temples[1])}
                  className="md:col-span-4 min-h-[280px] md:min-h-full rounded-2xl overflow-hidden relative group cursor-pointer border border-[#584141]/20 hover:border-[#ffb77a]/40 transition-all shadow-xl"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${destination.temples[1].image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131412]/95 via-[#131412]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-[#1f201e]/90 text-[#ffb77a] px-2.5 py-0.5 rounded-full font-['Geist'] text-[9px] font-semibold uppercase tracking-wider backdrop-blur-md border border-[#ffb77a]/30">
                        {destination.temples[1].tag}
                      </span>
                      {onPerformOffering && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onPerformOffering(destination.temples[1]);
                          }}
                          className="px-2.5 py-0.5 rounded-full bg-[#800020]/90 hover:bg-[#ffb3b5] hover:text-[#680018] text-[#ffdada] border border-[#ffb3b5]/40 text-[9px] font-semibold uppercase tracking-wider flex items-center gap-1 transition-all shadow-md cursor-pointer"
                        >
                          <Flame className="w-2.5 h-2.5 text-[#e9c349]" />
                          <span>Puja</span>
                        </button>
                      )}
                    </div>
                    <h3 className="font-['Playfair_Display'] text-[22px] sm:text-[24px] text-[#ffdada] mb-1 font-medium">
                      {destination.temples[1].name}
                    </h3>
                    <p className="font-['Geist'] text-xs sm:text-sm text-[#e0bfbf] line-clamp-2">
                      {destination.temples[1].description}
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-xs font-['Geist'] text-[#ffb77a] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore shrine</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section 03: Suggested Curated Yatra (Interactive) */}
          <section className="space-y-8 relative">
            <div className="absolute -left-12 top-0 text-[120px] font-['Playfair_Display'] text-[#2a2a28] leading-none select-none opacity-50 hidden lg:block">
              03
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10">
              <div>
                <h2 className="font-['Playfair_Display'] text-3xl sm:text-[48px] font-semibold text-[#e4e2de]">
                  Curated Yatra
                </h2>
                <p className="text-sm font-['Geist'] text-[#e0bfbf] mt-1">
                  Chronological spiritual schedule crafted for divine immersion
                </p>
              </div>

              <button
                onClick={onOpenAiPlanner}
                className="self-start sm:self-auto px-4 py-2 rounded-full border border-[#e9c349]/40 bg-[#cca730]/10 text-[#e9c349] hover:bg-[#cca730]/20 font-['Geist'] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Customize With AI
              </button>
            </div>

            <div className="bg-[#1f201e] rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-[#584141]/20 relative z-10">
              {/* Decorative radial gradient in background */}
              <div
                className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at right, #800020, transparent 70%)',
                }}
              />

              {/* Day Tabs */}
              <div className="flex items-center gap-3 mb-8 border-b border-[#584141]/20 pb-4 overflow-x-auto">
                {destination.itinerary.map((day) => {
                  const isActive = activeDay === day.dayNumber;
                  return (
                    <button
                      key={day.dayNumber}
                      onClick={() => setActiveDay(day.dayNumber)}
                      className={`font-['Geist'] text-[12px] font-semibold px-6 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#800020] text-[#ffdada] shadow-md shadow-[#800020]/30'
                          : 'text-[#e0bfbf] hover:text-[#e4e2de] hover:bg-[#2a2a28]'
                      }`}
                    >
                      DAY {day.dayNumber}
                    </button>
                  );
                })}
              </div>

              {/* Timeline Items */}
              <div className="space-y-8 relative">
                {/* Timeline vertical Line */}
                <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-[#584141]/30" />

                {currentItineraryDay?.items.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="flex gap-6 relative group cursor-pointer"
                  >
                    {/* Circle Node */}
                    <div className="w-8 h-8 rounded-full bg-[#393937] flex items-center justify-center border-2 border-[#1f201e] z-10 group-hover:bg-[#ffb3b5] transition-colors shrink-0">
                      <span className="w-2 h-2 rounded-full bg-[#e4e2de] group-hover:bg-[#680018] transition-colors" />
                    </div>

                    <div className="flex-1 pb-6 last:pb-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-['Geist'] text-[11px] text-[#e9c349] tracking-widest uppercase font-semibold">
                          {item.time}
                        </span>
                        {item.duration && (
                          <span className="text-[11px] font-['Geist'] text-[#e0bfbf]/60">
                            • {item.duration}
                          </span>
                        )}
                      </div>

                      <h4 className="font-['Playfair_Display'] text-[20px] font-medium text-[#e4e2de] mb-2 group-hover:text-[#ffdada] transition-colors">
                        {item.title}
                      </h4>

                      <p className="font-['Geist'] text-sm sm:text-[15px] text-[#e0bfbf] leading-relaxed">
                        {item.description}
                      </p>

                      {item.tips && (
                        <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#131412]/60 border border-[#584141]/30 text-xs font-['Geist'] text-[#ffb77a]">
                          <span className="material-symbols-outlined text-[14px]">lightbulb</span>
                          <span>{item.tips}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Sticky Sidebar (4 cols) */}
        <div className="lg:col-span-4 relative mt-12 lg:mt-0">
          <div className="sticky top-28 space-y-8">
            {/* Action Card: Plan Your Journey */}
            <div className="bg-[#1b1c1a] p-8 rounded-3xl shadow-2xl border border-[#584141]/20 relative overflow-hidden group">
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-[#ffb3b5] via-[#e9c349] to-[#ffb77a]" />

              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-[#393937] rounded-full flex items-center justify-center mx-auto shadow-inner text-[#ffdada]">
                  <span className="material-symbols-outlined text-3xl">flight_takeoff</span>
                </div>

                <div>
                  <h3 className="font-['Playfair_Display'] text-[28px] font-semibold text-[#e4e2de]">
                    Plan Your Journey
                  </h3>
                  <p className="font-['Geist'] text-sm text-[#e0bfbf] mt-2 leading-relaxed">
                    Let our AI craft a personalized itinerary based on your spiritual preferences and schedule.
                  </p>
                </div>

                <button
                  onClick={onOpenAiPlanner}
                  className="w-full py-4 px-6 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-[12px] font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all shadow-lg hover:shadow-[#800020]/40 flex justify-center items-center gap-2 group cursor-pointer"
                >
                  <span>Start Planning</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-[18px]">
                    arrow_forward
                  </span>
                </button>

                <p className="font-['Geist'] text-[10px] text-[#e0bfbf]/60 uppercase tracking-wider">
                  Takes less than 2 minutes
                </p>
              </div>
            </div>

            {/* Local Tips / Essential Wisdom Bento */}
            <div className="bg-[#131412] p-6 rounded-3xl border border-[#584141]/20 space-y-6">
              <h4 className="font-['Playfair_Display'] text-[20px] font-medium text-[#e4e2de] border-b border-[#584141]/20 pb-4">
                Essential Wisdom
              </h4>

              <ul className="space-y-5">
                {destination.wisdom.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1f201e] border border-[#584141]/30 flex items-center justify-center shrink-0 mt-1">
                      <span className="material-symbols-outlined text-[#ffb77a] text-[16px]">
                        {w.icon}
                      </span>
                    </div>
                    <div>
                      <span className="font-['Geist'] text-[12px] font-semibold text-[#e4e2de] block mb-1">
                        {w.title}
                      </span>
                      <p className="font-['Geist'] text-xs sm:text-sm text-[#e0bfbf] leading-relaxed">
                        {w.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Current Weather Widget */}
            <div className="bg-[#1f201e] p-6 rounded-3xl flex items-center justify-between border border-[#584141]/20">
              <div>
                <span className="font-['Geist'] text-[10px] text-[#e0bfbf] uppercase tracking-widest block mb-1 font-semibold">
                  Current Weather
                </span>
                <div className="flex items-end gap-2">
                  <span className="font-['Playfair_Display'] text-[36px] text-[#e4e2de] leading-none font-semibold">
                    {destination.weather.temp}°
                  </span>
                  <span className="font-['Geist'] text-[#e0bfbf] text-sm mb-1 font-medium">
                    {destination.weather.unit}
                  </span>
                </div>
                <span className="text-[11px] font-['Geist'] text-[#ffb77a] block mt-1">
                  {destination.weather.condition}
                </span>
              </div>
              <span className="material-symbols-outlined text-[#e9c349] text-5xl animate-spin-slow">
                {destination.weather.icon}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-96 relative mt-12 overflow-hidden group">
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            boxShadow:
              'inset 0 30px 50px #131412, inset 0 -30px 50px #131412',
          }}
        />
        <div
          className="w-full h-full bg-cover bg-center opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
          style={{ backgroundImage: `url('${destination.mapImage}')` }}
        />

        <div className="absolute inset-0 flex items-center justify-center z-20">
          <button
            onClick={onOpenMapModal}
            className="bg-[#131412]/90 backdrop-blur-xl px-8 py-4 rounded-full border border-[#584141]/40 flex items-center gap-3 hover:bg-[#800020] hover:text-[#ffdada] hover:border-[#ffb3b5]/50 transition-all shadow-2xl hover:scale-105 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[#ffb3b5] text-[20px]">
              location_on
            </span>
            <span className="font-['Geist'] text-xs font-semibold text-[#e4e2de] tracking-widest uppercase">
              Explore Map
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
