import React, { useState } from 'react';
import { SavedTrip, DayItinerary, NavPage } from '../types';
import { Bookmark, Calendar, CheckSquare, Square, Trash2, Printer, Plus, MapPin, Sparkles, FileText } from 'lucide-react';

interface MyTripsViewProps {
  savedTrips: SavedTrip[];
  onDeleteTrip: (id: string) => void;
  onToggleChecklist: (tripId: string, itemIndex: number) => void;
  onNavigate: (page: NavPage) => void;
  onOpenAiPlanner: () => void;
}

export const MyTripsView: React.FC<MyTripsViewProps> = ({
  savedTrips,
  onDeleteTrip,
  onToggleChecklist,
  onNavigate,
  onOpenAiPlanner,
}) => {
  const [activeTripId, setActiveTripId] = useState<string>(savedTrips[0]?.id || '');
  const selectedTrip = savedTrips.find((t) => t.id === activeTripId) || savedTrips[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020]/30 border border-[#ffb3b5]/30 text-[#ffdada] text-xs font-['Geist'] font-semibold uppercase tracking-widest">
            <Bookmark className="w-3.5 h-3.5 text-[#e9c349]" />
            Personal Pilgrimage Register
          </div>

          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-semibold text-[#e4e2de]">
            My Sacred Yatras
          </h1>

          <p className="font-['Geist'] text-base text-[#e0bfbf]">
            Manage your saved pilgrimage itineraries, ritual essentials checklists, and sacred notes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedTrip && (
            <button
              onClick={handlePrint}
              className="px-4 py-3 bg-[#1f201e] border border-[#584141]/40 text-[#e4e2de] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#2a2a28] transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4 text-[#e0bfbf]" />
              Print Itinerary
            </button>
          )}

          <button
            onClick={onOpenAiPlanner}
            className="px-5 py-3 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center gap-2 shadow-lg shadow-[#800020]/30 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Yatra
          </button>
        </div>
      </div>

      {savedTrips.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Trips sidebar selector (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-['Playfair_Display'] text-xl text-[#ffdada] font-medium">
              Saved Itineraries ({savedTrips.length})
            </h3>

            <div className="space-y-3">
              {savedTrips.map((trip) => {
                const isSelected = selectedTrip?.id === trip.id;
                return (
                  <div
                    key={trip.id}
                    onClick={() => setActiveTripId(trip.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#1f201e] border-[#ffdada]/60 shadow-xl ring-1 ring-[#ffdada]/20'
                        : 'bg-[#1b1c1a] border-[#584141]/20 hover:border-[#584141]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-['Geist'] font-semibold uppercase tracking-widest text-[#e9c349]">
                          {trip.destination}
                        </span>
                        <h4 className="font-['Playfair_Display'] text-lg font-medium text-[#e4e2de] mt-1">
                          {trip.title}
                        </h4>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('Remove this saved yatra?')) {
                            onDeleteTrip(trip.id);
                          }
                        }}
                        className="text-[#e0bfbf]/40 hover:text-red-400 p-1 transition-colors"
                        title="Delete Yatra"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#584141]/20 flex items-center justify-between text-xs font-['Geist'] text-[#e0bfbf]/70">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#ffb77a]" />
                        {trip.days} Days
                      </span>
                      <span className="capitalize px-2 py-0.5 rounded-full bg-[#131412] text-[10px] text-[#ffdada]">
                        {trip.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Trip Detail View (8 cols) */}
          {selectedTrip && (
            <div className="lg:col-span-8 bg-[#1b1c1a] p-6 sm:p-8 rounded-3xl border border-[#584141]/20 space-y-8 print:bg-white print:text-black">
              {/* Trip Header Banner */}
              <div className="border-b border-[#584141]/20 pb-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-['Geist'] text-[#e9c349] font-semibold uppercase tracking-widest">
                  <MapPin className="w-4 h-4" />
                  {selectedTrip.destination} Pilgrimage
                </div>
                <h2 className="font-['Playfair_Display'] text-3xl text-[#ffdada] font-semibold">
                  {selectedTrip.title}
                </h2>
                <p className="text-xs font-['Geist'] text-[#e0bfbf]">
                  Duration: {selectedTrip.days} Days • Devotees: {selectedTrip.devotees}
                </p>
              </div>

              {/* Day by Day Schedule */}
              <div className="space-y-6">
                <h3 className="font-['Playfair_Display'] text-xl text-[#ffdada] font-medium">
                  Detailed Itinerary
                </h3>

                <div className="space-y-4">
                  {selectedTrip.itinerary.map((day) => (
                    <div key={day.dayNumber} className="bg-[#131412] p-5 rounded-2xl border border-[#584141]/20 space-y-3">
                      <div className="font-['Playfair_Display'] text-base text-[#ffb77a] font-medium flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#800020] text-xs font-['Geist'] flex items-center justify-center font-bold text-[#ffdada]">
                          {day.dayNumber}
                        </span>
                        Day {day.dayNumber}: {day.title}
                      </div>

                      <div className="space-y-3 pl-2 border-l border-[#584141]/30">
                        {day.items.map((item, idx) => (
                          <div key={item.id || idx} className="text-xs font-['Geist'] space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[#e9c349] font-semibold">{item.time}</span>
                              <span className="text-[#e4e2de] font-medium">{item.title}</span>
                            </div>
                            <p className="text-[#e0bfbf]">{item.description}</p>
                            {item.tips && (
                              <div className="text-[11px] text-[#ffb77a] bg-[#1f201e] px-2 py-0.5 rounded inline-block">
                                Note: {item.tips}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rituals & Puja Checklist */}
              <div className="bg-[#131412] p-6 rounded-2xl border border-[#584141]/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-['Playfair_Display'] text-lg text-[#ffdada] font-medium flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-[#e9c349]" />
                    Pilgrimage & Ritual Essentials Checklist
                  </h3>
                  <span className="text-[11px] font-['Geist'] text-[#e0bfbf]/60">
                    {selectedTrip.checklist.filter((c) => c.completed).length} / {selectedTrip.checklist.length} Packed
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedTrip.checklist.map((item, cIdx) => (
                    <button
                      key={item.id || cIdx}
                      onClick={() => onToggleChecklist(selectedTrip.id, cIdx)}
                      className={`p-3 rounded-xl text-xs font-['Geist'] text-left flex items-center gap-2.5 transition-colors ${
                        item.completed
                          ? 'bg-[#1f201e] text-[#e0bfbf]/50 line-through'
                          : 'bg-[#1b1c1a] text-[#e4e2de] hover:bg-[#2a2a28]'
                      }`}
                    >
                      {item.completed ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#e0bfbf]/40 shrink-0" />
                      )}
                      <span>{item.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-24 bg-[#1b1c1a] rounded-3xl border border-[#584141]/20 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#131412] border border-[#584141]/30 flex items-center justify-center text-[#ffb77a] mx-auto">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="font-['Playfair_Display'] text-2xl text-[#ffdada]">
            No Saved Pilgrimages Yet
          </h3>
          <p className="text-sm font-['Geist'] text-[#e0bfbf] max-w-md mx-auto">
            Explore sacred destinations or use our AI Yatra Planner to curate and save personalized itineraries.
          </p>
          <button
            onClick={() => onNavigate('yatra-planner')}
            className="px-6 py-3.5 bg-[#800020] text-[#ffdada] rounded-xl font-['Geist'] text-xs font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Plan Your First Yatra
          </button>
        </div>
      )}
    </div>
  );
};
