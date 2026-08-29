import React, { useState } from 'react';
import { Destination, DayItinerary } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { Sparkles, Calendar, Clock, MapPin, Check, BookmarkPlus, ArrowRight, Shield, RefreshCw } from 'lucide-react';

interface YatraPlannerViewProps {
  onSaveTrip: (trip: { destination: string; title: string; days: number; itinerary: DayItinerary[] }) => void;
  onOpenAiAssistant: () => void;
}

export const YatraPlannerView: React.FC<YatraPlannerViewProps> = ({ onSaveTrip, onOpenAiAssistant }) => {
  const [selectedDestination, setSelectedDestination] = useState<string>('Varanasi');
  const [days, setDays] = useState<number>(3);
  const [devoteeType, setDevoteeType] = useState<string>('Family with Senior Citizens');
  const [pace, setPace] = useState<string>('Meditative & Unhurried');
  const [selectedThemes, setSelectedThemes] = useState<string[]>([
    'Principal Jyotirlinga Darshan',
    'Morning Subah-e-Banaras Aarti',
    'Evening Ganga Boat Parikrama',
    'Authentic Sattvic Meals',
  ]);
  const [travelDates, setTravelDates] = useState<string>('Upcoming Auspicious Month');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<any | null>(null);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const availableThemes = [
    'Principal Jyotirlinga Darshan',
    'Morning Subah-e-Banaras Aarti',
    'Evening Ganga Boat Parikrama',
    'Authentic Sattvic Meals',
    'Ashram Dhyana & Yoga Sessions',
    'Historical Silk & Brass Weaving',
    'Sarnath Buddhist Heritage',
    'Kotwal Kaal Bhairav Raksha Sutra',
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setSavedSuccess(false);

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: selectedDestination,
          days,
          devoteeType,
          pace,
          preferences: selectedThemes,
          travelDates,
        }),
      });

      const data = await response.json();
      if (data.itinerary) {
        setGeneratedItinerary(data.itinerary);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!generatedItinerary) return;

    const formattedDays: DayItinerary[] = (generatedItinerary.days || []).map((d: any, idx: number) => ({
      dayNumber: d.day || idx + 1,
      title: d.title || `Day ${idx + 1}`,
      theme: d.title,
      items: (d.activities || []).map((a: any, actIdx: number) => ({
        id: `plan-${idx}-${actIdx}`,
        time: a.time || '08:00 AM',
        title: a.title || 'Sacred Activity',
        description: a.description || '',
        duration: a.duration,
        tips: a.tips,
      })),
    }));

    onSaveTrip({
      destination: selectedDestination,
      title: generatedItinerary.title || `${days}-Day Sacred Yatra to ${selectedDestination}`,
      days,
      itinerary: formattedDays,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020]/30 border border-[#ffb3b5]/30 text-[#ffdada] text-xs font-['Geist'] font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#e9c349]" />
          Intelligent Vedic Pilgrimage Planning
        </div>

        <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-semibold text-[#e4e2de]">
          Curate Your Sacred Yatra
        </h1>

        <p className="font-['Geist'] text-base text-[#e0bfbf] leading-relaxed">
          Specify your pilgrimage destination, duration, party composition, and sacred interests. Our Vedic intelligence crafts an optimized schedule respecting aarti timings, queue windows, and physical accessibility.
        </p>
      </div>

      {/* Main Form + Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Controls (5 cols) */}
        <div className="lg:col-span-5 bg-[#1b1c1a] p-6 sm:p-8 rounded-3xl border border-[#584141]/20 space-y-6">
          <h3 className="font-['Playfair_Display'] text-2xl text-[#ffdada] font-medium border-b border-[#584141]/20 pb-4">
            Pilgrimage Parameters
          </h3>

          {/* Destination */}
          <div className="space-y-2">
            <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
              Sacred Destination
            </label>
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="w-full bg-[#131412] border border-[#584141]/40 rounded-xl px-4 py-3 text-sm text-[#e4e2de] focus:outline-none focus:border-[#ffb3b5]"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} — {d.subtitle} ({d.state})
                </option>
              ))}
              <option value="Tirupati Balaji">Tirupati Balaji (Andhra Pradesh)</option>
              <option value="Jagannath Puri">Jagannath Puri (Odisha)</option>
              <option value="Ujjain Mahakaleshwar">Ujjain Mahakaleshwar (Madhya Pradesh)</option>
              <option value="Madurai Meenakshi">Madurai Meenakshi (Tamil Nadu)</option>
            </select>
          </div>

          {/* Duration in Days */}
          <div className="space-y-2">
            <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
              Pilgrimage Duration
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 5, 7].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={`py-2.5 rounded-xl font-['Geist'] text-xs font-semibold transition-colors ${
                    days === d
                      ? 'bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/40 shadow-sm'
                      : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
                  }`}
                >
                  {d} Day{d > 1 ? 's' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Devotee Profile */}
          <div className="space-y-2">
            <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
              Devotee Group Composition
            </label>
            <select
              value={devoteeType}
              onChange={(e) => setDevoteeType(e.target.value)}
              className="w-full bg-[#131412] border border-[#584141]/40 rounded-xl px-4 py-3 text-sm text-[#e4e2de] focus:outline-none focus:border-[#ffb3b5]"
            >
              <option value="Family with Senior Citizens">Family with Senior Citizens (Wheelchair & Gentle Pace)</option>
              <option value="Solo Spiritual Seeker">Solo Spiritual Seeker (Intensive Dhyana & Aarti)</option>
              <option value="Devout Couple">Devout Couple (Special Pooja & Corridor Darshan)</option>
              <option value="Group of Pilgrims / Satsang">Group of Pilgrims / Satsang (Collective Parikrama)</option>
            </select>
          </div>

          {/* Pace */}
          <div className="space-y-2">
            <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
              Yatra Pace
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Meditative & Unhurried',
                'Comprehensive & Active',
              ].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPace(p)}
                  className={`p-3 rounded-xl text-xs font-['Geist'] text-left transition-colors ${
                    pace === p
                      ? 'bg-[#800020]/60 text-[#ffdada] border border-[#ffb3b5]/40'
                      : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Themes */}
          <div className="space-y-2">
            <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
              Sacred Focus & Experiences
            </label>
            <div className="flex flex-wrap gap-2">
              {availableThemes.map((theme) => {
                const isSelected = selectedThemes.includes(theme);
                return (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        setSelectedThemes(selectedThemes.filter((t) => t !== theme));
                      } else {
                        setSelectedThemes([...selectedThemes, theme]);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-['Geist'] transition-colors ${
                      isSelected
                        ? 'bg-[#e9c349] text-[#131412] font-semibold'
                        : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
                    }`}
                  >
                    {theme}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-4 bg-[#800020] text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#800020]/30 disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Synthesizing Divine Itinerary...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#e9c349]" />
                Generate Tailored Yatra Plan
              </>
            )}
          </button>
        </div>

        {/* Right Output Preview (7 cols) */}
        <div className="lg:col-span-7 bg-[#1b1c1a] p-6 sm:p-8 rounded-3xl border border-[#584141]/20 space-y-6">
          {generatedItinerary ? (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#584141]/20 pb-6">
                <div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] uppercase tracking-widest font-semibold bg-[#e9c349]/20 text-[#e9c349] border border-[#e9c349]/30">
                    Curated for {devoteeType}
                  </span>
                  <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#ffdada] font-medium mt-2">
                    {generatedItinerary.title}
                  </h3>
                  <p className="text-xs font-['Geist'] text-[#e0bfbf] mt-1">
                    {generatedItinerary.summary}
                  </p>
                </div>

                <button
                  onClick={handleSave}
                  className="self-start sm:self-auto px-5 py-2.5 bg-[#800020] text-[#ffdada] rounded-xl text-xs font-['Geist'] font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-colors flex items-center gap-2 shadow-md shrink-0 cursor-pointer"
                >
                  {savedSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Saved To My Trips
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4" />
                      Save Itinerary
                    </>
                  )}
                </button>
              </div>

              {/* Day Schedules */}
              <div className="space-y-6">
                {generatedItinerary.days?.map((day: any, idx: number) => (
                  <div key={idx} className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/20 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#584141]/20 pb-2">
                      <div className="flex items-center gap-2 font-['Playfair_Display'] text-lg text-[#ffdada]">
                        <span className="w-6 h-6 rounded-full bg-[#800020] text-xs font-['Geist'] flex items-center justify-center font-bold">
                          {day.day || idx + 1}
                        </span>
                        Day {day.day || idx + 1}: {day.title}
                      </div>
                    </div>

                    <div className="space-y-3 pl-2">
                      {day.activities?.map((act: any, actIdx: number) => (
                        <div key={actIdx} className="space-y-1">
                          <div className="flex items-center gap-2 font-['Geist'] text-xs">
                            <span className="text-[#e9c349] font-semibold">{act.time}</span>
                            <span className="text-[#e4e2de] font-medium">{act.title}</span>
                            {act.duration && (
                              <span className="text-[#e0bfbf]/50 text-[11px]">• {act.duration}</span>
                            )}
                          </div>
                          <p className="text-xs font-['Geist'] text-[#e0bfbf] leading-relaxed">
                            {act.description}
                          </p>
                          {act.tips && (
                            <div className="text-[11px] font-['Geist'] text-[#ffb77a] bg-[#1b1c1a] px-2.5 py-1 rounded-lg border border-[#584141]/20 inline-block">
                              Pro Tip: {act.tips}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Etiquette & Wisdom */}
              {generatedItinerary.essentialEtiquette && (
                <div className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/20 space-y-2">
                  <div className="text-xs font-['Geist'] font-semibold text-[#e9c349] uppercase tracking-wider flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    Essential Yatra Etiquette & Attire
                  </div>
                  <ul className="list-disc list-inside text-xs font-['Geist'] text-[#e0bfbf] space-y-1">
                    {generatedItinerary.essentialEtiquette.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="h-[480px] flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#131412] border border-[#584141]/30 flex items-center justify-center text-[#e9c349]">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl text-[#ffdada]">
                Interactive Yatra Blueprint
              </h3>
              <p className="text-sm font-['Geist'] text-[#e0bfbf] max-w-md leading-relaxed">
                Configure your pilgrimage parameters on the left to generate an authentic, custom timeline tailored specifically for your dates and spiritual intentions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
