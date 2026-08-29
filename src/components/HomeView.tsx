import React from 'react';
import { NavPage } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { ALL_TEMPLES } from '../data/temples';
import { SACRED_FESTIVALS } from '../data/festivals';
import { Sparkles, MapPin, ArrowRight, Sun, Calendar, ShieldCheck, Heart, Users, Flame, Flower2 } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: NavPage) => void;
  onSelectDestination: (id: string) => void;
  onOpenAiAssistant: () => void;
  onOpenVirtualOffering?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectDestination,
  onOpenAiAssistant,
  onOpenVirtualOffering,
}) => {
  const circuits = [
    {
      name: '12 Jyotirlingas',
      desc: 'The supreme radiance pillars of Mahadev across Bharat (Kashi, Somnath, Mahakaleshwar, Kedarnath, Rameswaram...)',
      count: '12 Holy Shrines',
      icon: 'local_fire_department',
      accent: '#ffb3b5',
    },
    {
      name: 'Char Dham',
      desc: 'The four cardinal spiritual corners established by Adi Shankaracharya (Badrinath, Dwarka, Puri, Rameswaram)',
      count: '4 Eternal Dhams',
      icon: 'temple_hindu',
      accent: '#e9c349',
    },
    {
      name: '51 Shaktipeeths',
      desc: 'Cosmic sanctuaries of the Divine Mother where sacred relics of Sati landed during Shiva’s Tandava',
      count: '51 Divine Peeths',
      icon: 'flare',
      accent: '#ffb77a',
    },
    {
      name: 'Sapta Mokshapuri',
      desc: 'The seven holy cities granting liberation: Ayodhya, Mathura, Maya (Haridwar), Kashi, Kanchi, Avantika, Dvaravati',
      count: '7 Liberation Cities',
      icon: 'water_drop',
      accent: '#ffdada',
    },
  ];

  const liveAartis = [
    { temple: 'Kashi Vishwanath, Varanasi', aarti: 'Sandhya Aarti', time: '07:00 PM', status: 'Upcoming' },
    { temple: 'Mahakaleshwar, Ujjain', aarti: 'Bhasma Aarti', time: '04:00 AM', status: 'Brahma Muhurta' },
    { temple: 'Shri Ram Janmabhoomi, Ayodhya', aarti: 'Bhog Sandhya Aarti', time: '07:00 PM', status: 'Upcoming' },
    { temple: 'Dashashwamedh Ghat, Varanasi', aarti: 'Maha Ganga Aarti', time: '06:45 PM', status: 'Live Daily' },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center -mt-20 pt-24 pb-20 px-5 sm:px-8 lg:px-16 overflow-hidden">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaHkx35OI2MtjwHUejUon9ZL7mehJbUX8A9iDr3jKPrBzpkJtOiwVMwxOGAwhkIxh4xpb2twl2ZEd94RIlH_gB_0kQvpNgRWI5Q5p41Vsg24Tpp5yyYtEVab8QETe988-5P8JL5vvQaMHcpIL2fO3vxdKZ817t2OAX830RpP3YQ2Cq_V379vMepx0N9xyfRUs9u4no8NzK2csnUIFzJpK1dmM_G53zJq-hOWfZpJbxH-9fSsvuZiFKaA')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131412] via-[#131412]/75 to-[#131412]/40" />

        <div className="relative z-10 max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1f201e]/90 border border-[#e9c349]/30 text-[#e9c349] text-xs font-['Geist'] font-semibold uppercase tracking-widest backdrop-blur-md shadow-lg">
            <span className="material-symbols-outlined text-[16px]">temple_hindu</span>
            The Sacred Pilgrimages of Bharat
          </div>

          <h1 className="font-['Playfair_Display'] text-4xl sm:text-6xl lg:text-7xl font-bold text-[#e4e2de] leading-tight">
            Journey Into The Divine Soul of <span className="text-[#ffdada]">Bharat</span>
          </h1>

          <p className="font-['Geist'] text-base sm:text-lg text-[#e0bfbf] max-w-2xl mx-auto leading-relaxed">
            Experience timeless sacred sanctuaries, illuminated river aartis, and ancient temple corridors. Plan authentic Vedic yatras with AI-guided precision and deep reverence.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                onSelectDestination('varanasi');
                onNavigate('explore');
              }}
              className="px-8 py-4 bg-[#800020] text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#ffb3b5] hover:text-[#680018] transition-all shadow-xl shadow-[#800020]/40 flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Varanasi</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenVirtualOffering && (
              <button
                onClick={onOpenVirtualOffering}
                className="px-8 py-4 bg-gradient-to-r from-[#800020]/80 to-[#cca730]/30 border border-[#e9c349]/50 text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:border-[#e9c349] transition-all shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Flame className="w-4 h-4 text-[#e9c349]" />
                <span>Perform Digital Puja</span>
              </button>
            )}

            <button
              onClick={onOpenAiAssistant}
              className="px-8 py-4 bg-[#1f201e]/90 backdrop-blur-md border border-[#e9c349]/40 text-[#e9c349] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#cca730]/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Yatra Companion</span>
            </button>
          </div>
        </div>
      </section>

      {/* Live Aarti & Darshan Schedule Strip */}
      <div className="w-full bg-[#1b1c1a] border-y border-[#584141]/20 py-4 px-5 lg:px-16 overflow-x-auto">
        <div className="max-w-[1280px] mx-auto flex items-center gap-6 text-xs font-['Geist'] whitespace-nowrap">
          <div className="flex items-center gap-2 text-[#e9c349] font-semibold uppercase tracking-wider shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Sacred Darshan Timings:
          </div>

          <div className="flex items-center gap-6 overflow-x-auto">
            {liveAartis.map((a, i) => (
              <div key={i} className="flex items-center gap-2 bg-[#131412] px-3.5 py-1.5 rounded-xl border border-[#584141]/30">
                <span className="text-[#ffdada] font-medium">{a.temple}:</span>
                <span className="text-[#ffb77a]">{a.aarti} ({a.time})</span>
                <span className="text-[10px] text-[#e0bfbf]/60 bg-[#1f201e] px-1.5 py-0.5 rounded">
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-[1280px] mx-auto px-5 lg:px-16 py-20 space-y-24">
        {/* Sacred Circuits */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-semibold text-[#e4e2de]">
              Sacred Pilgrimage Circuits
            </h2>
            <p className="font-['Geist'] text-sm text-[#e0bfbf]">
              Follow the ancient parikramas walked by Adi Shankaracharya, Goswami Tulsidas, and millions of devout seekers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {circuits.map((circ, idx) => (
              <div
                key={idx}
                onClick={() => onNavigate('temples')}
                className="bg-[#1b1c1a] p-6 rounded-3xl border border-[#584141]/20 hover:border-[#ffb3b5]/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#131412] border border-[#584141]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[24px]" style={{ color: circ.accent }}>
                      {circ.icon}
                    </span>
                  </div>
                  <span className="text-[10px] font-['Geist'] uppercase tracking-widest font-semibold px-2.5 py-0.5 rounded-full bg-[#131412] border border-[#584141]/30" style={{ color: circ.accent }}>
                    {circ.count}
                  </span>
                  <h3 className="font-['Playfair_Display'] text-xl font-medium text-[#ffdada] mt-3 mb-2">
                    {circ.name}
                  </h3>
                  <p className="font-['Geist'] text-xs text-[#e0bfbf] leading-relaxed">
                    {circ.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#584141]/20 flex items-center justify-between text-xs font-['Geist'] text-[#ffdada] font-semibold">
                  <span>Explore Shrines</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Sacred Destinations */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-['Geist'] text-[#e9c349] font-semibold uppercase tracking-widest">
                Sacred Sanctuaries
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-semibold text-[#e4e2de] mt-1">
                Featured Holy Portals
              </h2>
            </div>

            <button
              onClick={() => onNavigate('explore')}
              className="font-['Geist'] text-xs font-semibold text-[#ffdada] uppercase tracking-wider hover:text-[#ffb3b5] flex items-center gap-1.5"
            >
              <span>View All Portals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map((dest) => (
              <div
                key={dest.id}
                onClick={() => {
                  onSelectDestination(dest.id);
                  onNavigate('explore');
                }}
                className="bg-[#1b1c1a] rounded-3xl overflow-hidden border border-[#584141]/20 hover:border-[#ffdada]/40 transition-all duration-300 group cursor-pointer shadow-xl flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b1c1a] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] font-semibold tracking-wider uppercase bg-[#131412]/80 backdrop-blur-md text-[#ffdada] border border-[#584141]/40">
                      {dest.state}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-['Geist'] text-[#e0bfbf]">
                    <span className="flex items-center gap-1 text-[#e9c349]">
                      <Sun className="w-3.5 h-3.5" />
                      {dest.bestTime}
                    </span>
                    <span>{dest.templeCount}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-['Playfair_Display'] text-2xl font-medium text-[#ffdada] group-hover:text-[#ffb3b5] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs font-['Geist'] text-[#ffb77a] font-medium mb-2">
                      {dest.subtitle}
                    </p>
                    <p className="text-xs font-['Geist'] text-[#e0bfbf] line-clamp-3 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#584141]/20 flex items-center justify-between text-xs font-['Geist'] font-semibold text-[#ffdada]">
                    <span>Begin Yatra Experience</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#e9c349]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Virtual Puja Offering Feature Highlight */}
        <section className="bg-[#1b1c1a] rounded-3xl p-8 sm:p-10 border border-[#584141]/30 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#800020]/60 text-[#ffdada] text-[10px] font-['Geist'] font-semibold uppercase tracking-widest border border-[#ffb3b5]/30">
                <Flame className="w-3.5 h-3.5 text-[#e9c349]" />
                Digital Puja & Sacred Prasad
              </div>

              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-[#ffdada] font-semibold">
                Symbolic Virtual Offering & Personalized Mantras
              </h2>

              <p className="font-['Geist'] text-sm sm:text-base text-[#e0bfbf] leading-relaxed">
                Connect your heart with ancient shrines from anywhere in the world. Light a brass diya, shower sacred Pushpanjali petals over deity sanctums, ring the temple bell, and receive an authentic personalized Vedic mantra tailored to your prayer intentions.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                {onOpenVirtualOffering && (
                  <button
                    onClick={onOpenVirtualOffering}
                    className="px-6 py-3.5 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center gap-2 shadow-lg shadow-[#800020]/40 cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-[#e9c349]" />
                    Light a Diya Now
                  </button>
                )}

                <button
                  onClick={() => onNavigate('temples')}
                  className="px-6 py-3.5 bg-[#131412] border border-[#584141]/40 text-[#e4e2de] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#2a2a28] transition-all flex items-center gap-2"
                >
                  <span>Select Temple Shrine</span>
                  <ArrowRight className="w-4 h-4 text-[#e9c349]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/30 text-center space-y-2">
                <div className="text-3xl">🪔</div>
                <div className="text-xs font-semibold text-[#ffdada]">Brass Deepam</div>
                <p className="text-[11px] text-[#e0bfbf]/70">Flickering flame with pure ghee wick</p>
              </div>
              <div className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/30 text-center space-y-2">
                <div className="text-3xl">🌸</div>
                <div className="text-xs font-semibold text-[#ffdada]">Pushpanjali</div>
                <p className="text-[11px] text-[#e0bfbf]/70">Lotus, marigold & bilva showers</p>
              </div>
              <div className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/30 text-center space-y-2">
                <div className="text-3xl">🔔</div>
                <div className="text-xs font-semibold text-[#ffdada]">Ghanta Vadan</div>
                <p className="text-[11px] text-[#e0bfbf]/70">Sacred 528Hz acoustic temple chime</p>
              </div>
              <div className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/30 text-center space-y-2">
                <div className="text-3xl">✨</div>
                <div className="text-xs font-semibold text-[#ffdada]">Personalized Mantra</div>
                <p className="text-[11px] text-[#e0bfbf]/70">Devanagari text & 108 Japa counter</p>
              </div>
            </div>
          </div>
        </section>

        {/* AI Pilgrimage Banner */}
        <section className="bg-gradient-to-r from-[#800020]/40 via-[#1b1c1a] to-[#131412] rounded-3xl p-8 sm:p-12 border border-[#800020]/50 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#800020] text-[#ffdada] text-[10px] font-['Geist'] font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#e9c349]" />
              Divya Intelligence
            </div>

            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-[#ffdada] font-semibold">
              Tailored Pilgrimages Guided by Vedic Intelligence
            </h2>

            <p className="font-['Geist'] text-sm sm:text-base text-[#e0bfbf] leading-relaxed">
              Whether traveling with elderly parents needing wheelchair routes, seeking quiet meditation caves in Rishikesh, or participating in midnight Bhasma Aarti at Ujjain, Divya AI curates your authentic itinerary in moments.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={onOpenAiAssistant}
                className="px-6 py-3.5 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Launch Yatra Generator
              </button>
              <button
                onClick={() => onNavigate('festivals')}
                className="px-6 py-3.5 bg-[#1f201e] border border-[#584141]/40 text-[#e4e2de] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#2a2a28] transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#ffb77a]" />
                View Sacred Calendar
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
