import React, { useState, useRef, useEffect } from 'react';
import { Destination, ChatMessage, DayItinerary } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { X, Sparkles, Send, Bot, User, RefreshCw, BookmarkPlus, Compass, Calendar, Clock, Check } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDestination: Destination;
  onSaveGeneratedTrip: (trip: { destination: string; title: string; days: number; itinerary: DayItinerary[] }) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  currentDestination,
  onSaveGeneratedTrip,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'itinerary-maker'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Hari Om! I am Divya AI, your spiritual guide for sacred pilgrimages across Bharat. Ask me anything about temple rituals, darshan timings, dress codes, history, or Vedic customs in ${currentDestination.name} and beyond.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        `Best time for ${currentDestination.name} Ganga Aarti?`,
        `Dress code & rules for inner sanctum darshan`,
        `How to book Kashi Vishwanath VIP Sugam Darshan?`,
        `Wheelchair accessibility for senior devotees`,
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Itinerary Generator Form state
  const [targetDest, setTargetDest] = useState(currentDestination.name);
  const [days, setDays] = useState(3);
  const [devoteeType, setDevoteeType] = useState('Family with Elders');
  const [pace, setPace] = useState('Balanced & Meditative');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Temple Darshans',
    'Morning & Evening Aarti',
    'Local Sattvic Cuisine',
  ]);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<any | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({ role: m.role, text: m.content })),
          context: {
            destination: currentDestination.name,
            state: currentDestination.state,
          },
        }),
      });

      const data = await response.json();

      const botMsg: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: data.reply || 'May your sacred yatra be filled with divine light and peace.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: [
          'What are the recommended mantras to chant during darshan?',
          'Suggest authentic prasad stalls nearby',
          'Explain the historical significance of the main shrine',
        ],
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: `Hari Om. Regarding "${text}", for a sacred visit to ${currentDestination.name}, we recommend commencing your day at Brahma Muhurta (around 5:00 AM) for morning snana and aarti, wearing pure traditional attire, and securing corridor passes early.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateItinerary = async () => {
    setIsGeneratingPlan(true);
    setSavedSuccess(false);

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: targetDest,
          days,
          devoteeType,
          pace,
          preferences: selectedInterests,
        }),
      });

      const data = await response.json();
      if (data.itinerary) {
        setGeneratedResult(data.itinerary);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleSaveToTrips = () => {
    if (!generatedResult) return;
    const formattedDays: DayItinerary[] = (generatedResult.days || []).map((d: any, idx: number) => ({
      dayNumber: d.day || idx + 1,
      title: d.title || `Day ${idx + 1}`,
      theme: d.title,
      items: (d.activities || []).map((a: any, actIdx: number) => ({
        id: `gen-${idx}-${actIdx}`,
        time: a.time || '08:00 AM',
        title: a.title || 'Sacred Darshan',
        description: a.description || '',
        duration: a.duration,
        tips: a.tips,
      })),
    }));

    onSaveGeneratedTrip({
      destination: targetDest,
      title: generatedResult.title || `${days}-Day Sacred Yatra to ${targetDest}`,
      days: Number(days),
      itinerary: formattedDays,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="bg-[#1b1c1a] border border-[#584141]/40 rounded-3xl max-w-4xl w-full h-[88vh] max-h-[850px] flex flex-col overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#584141]/30 bg-[#131412] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#800020] to-[#e9c349] p-[1px] shadow-lg shadow-[#800020]/30 flex items-center justify-center">
              <div className="w-full h-full bg-[#131412] rounded-2xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#e9c349]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl text-[#ffdada] font-medium">
                  Divya AI Spiritual Companion
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-['Geist'] uppercase tracking-wider font-semibold bg-[#800020] text-[#ffdada]">
                  Gemini 3.7
                </span>
              </div>
              <p className="text-xs font-['Geist'] text-[#e0bfbf]">
                Vedic pilgrimage wisdom, real-time customs, & intelligent yatra crafting
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tabs */}
            <div className="bg-[#1f201e] p-1 rounded-full border border-[#584141]/30 hidden sm:flex items-center gap-1">
              <button
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-1.5 rounded-full text-xs font-['Geist'] font-semibold transition-all ${
                  activeTab === 'chat'
                    ? 'bg-[#800020] text-[#ffdada]'
                    : 'text-[#e0bfbf] hover:text-[#e4e2de]'
                }`}
              >
                Spiritual Chat
              </button>
              <button
                onClick={() => setActiveTab('itinerary-maker')}
                className={`px-4 py-1.5 rounded-full text-xs font-['Geist'] font-semibold transition-all ${
                  activeTab === 'itinerary-maker'
                    ? 'bg-[#800020] text-[#ffdada]'
                    : 'text-[#e0bfbf] hover:text-[#e4e2de]'
                }`}
              >
                Custom Yatra Planner
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#1f201e] border border-[#584141]/50 text-[#e4e2de] hover:bg-[#800020] hover:text-[#ffdada] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="sm:hidden flex border-b border-[#584141]/20 bg-[#171816]">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2.5 text-xs font-['Geist'] font-semibold ${
              activeTab === 'chat'
                ? 'bg-[#800020] text-[#ffdada]'
                : 'text-[#e0bfbf]'
            }`}
          >
            Spiritual Chat
          </button>
          <button
            onClick={() => setActiveTab('itinerary-maker')}
            className={`flex-1 py-2.5 text-xs font-['Geist'] font-semibold ${
              activeTab === 'itinerary-maker'
                ? 'bg-[#800020] text-[#ffdada]'
                : 'text-[#e0bfbf]'
            }`}
          >
            Yatra Planner
          </button>
        </div>

        {/* TAB 1: Chat View */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Messages list */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-3xl ${
                    msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                      msg.role === 'user'
                        ? 'bg-[#ffb3b5] text-[#680018]'
                        : 'bg-[#800020] text-[#ffdada]'
                    }`}
                  >
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className="space-y-2">
                    <div
                      className={`p-4 rounded-2xl text-sm font-['Geist'] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#800020] text-[#ffdada] rounded-tr-none'
                          : 'bg-[#1f201e] text-[#e4e2de] rounded-tl-none border border-[#584141]/20'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                      <div
                        className={`text-[10px] mt-2 font-['Geist'] ${
                          msg.role === 'user' ? 'text-[#ffdada]/60 text-right' : 'text-[#e0bfbf]/50'
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>

                    {/* Suggestions chips */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => handleSendMessage(sug)}
                            className="text-[11px] font-['Geist'] px-3 py-1 rounded-full bg-[#171816] text-[#ffb77a] hover:bg-[#800020] hover:text-[#ffdada] border border-[#584141]/30 transition-colors text-left"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 max-w-lg">
                  <div className="w-8 h-8 rounded-full bg-[#800020] text-[#ffdada] flex items-center justify-center shrink-0 animate-pulse">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-[#1f201e] p-4 rounded-2xl rounded-tl-none border border-[#584141]/20 text-xs font-['Geist'] text-[#e9c349] flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Consulting Vedic manuscripts & pilgrimage registers...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-[#131412] border-t border-[#584141]/30">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`Ask Divya AI about rituals, darshan timings, mantras, or routes...`}
                  className="flex-1 bg-[#1f201e] border border-[#584141]/40 rounded-full px-5 py-3 text-sm text-[#e4e2de] placeholder-[#e0bfbf]/40 focus:outline-none focus:border-[#e9c349]/60 font-['Geist']"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isLoading}
                  className="w-12 h-12 rounded-full bg-[#800020] text-[#ffdada] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#ffb3b5] hover:text-[#680018] flex items-center justify-center transition-colors shrink-0 shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: Custom Itinerary Generator */}
        {activeTab === 'itinerary-maker' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Left Controls Column */}
            <div className="lg:w-1/2 p-6 border-b lg:border-b-0 lg:border-r border-[#584141]/30 overflow-y-auto space-y-6 bg-[#171816]/50">
              <div>
                <label className="text-xs font-['Geist'] font-semibold uppercase tracking-wider text-[#ffdada] block mb-2">
                  Destination
                </label>
                <select
                  value={targetDest}
                  onChange={(e) => setTargetDest(e.target.value)}
                  className="w-full bg-[#1f201e] border border-[#584141]/40 rounded-xl px-4 py-2.5 text-sm text-[#e4e2de] focus:outline-none focus:border-[#ffb77a]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.state})
                    </option>
                  ))}
                  <option value="Ayodhya">Ayodhya</option>
                  <option value="Tirupati Balaji">Tirupati Balaji</option>
                  <option value="Jagannath Puri">Jagannath Puri</option>
                  <option value="Ujjain Mahakal">Ujjain Mahakal</option>
                  <option value="Madurai Meenakshi">Madurai Meenakshi</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-['Geist'] font-semibold uppercase tracking-wider text-[#ffdada] block mb-2">
                    Duration (Days)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 5, 7].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setDays(num)}
                        className={`flex-1 py-2 rounded-xl text-xs font-['Geist'] font-semibold transition-all ${
                          days === num
                            ? 'bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/40'
                            : 'bg-[#1f201e] text-[#e0bfbf] hover:bg-[#2a2a28]'
                        }`}
                      >
                        {num}D
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-['Geist'] font-semibold uppercase tracking-wider text-[#ffdada] block mb-2">
                    Pace
                  </label>
                  <select
                    value={pace}
                    onChange={(e) => setPace(e.target.value)}
                    className="w-full bg-[#1f201e] border border-[#584141]/40 rounded-xl px-3 py-2 text-xs text-[#e4e2de] focus:outline-none"
                  >
                    <option value="Relaxed & Meditative">Relaxed & Meditative</option>
                    <option value="Balanced & Meditative">Balanced</option>
                    <option value="Comprehensive (Cover All Shrines)">Fast / Comprehensive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-['Geist'] font-semibold uppercase tracking-wider text-[#ffdada] block mb-2">
                  Devotee Profile
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Family with Elders',
                    'Solo Spiritual Seeker',
                    'Couple Pilgrimage',
                    'Youth / Yoga Focus',
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDevoteeType(type)}
                      className={`p-2.5 rounded-xl text-xs font-['Geist'] text-left transition-colors ${
                        devoteeType === type
                          ? 'bg-[#800020]/60 text-[#ffdada] border border-[#ffb3b5]/40'
                          : 'bg-[#1f201e] text-[#e0bfbf] hover:bg-[#2a2a28]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-['Geist'] font-semibold uppercase tracking-wider text-[#ffdada] block mb-2">
                  Spiritual Focus & Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Temple Darshans',
                    'Morning & Evening Aarti',
                    'Ganga Boat Ride / Snana',
                    'Ashram Meditation',
                    'Local Sattvic Cuisine',
                    'Sacred Silk & Craft Guilds',
                    'Vedic Lectures & Satsang',
                  ].map((interest) => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setSelectedInterests(selectedInterests.filter((i) => i !== interest));
                          } else {
                            setSelectedInterests([...selectedInterests, interest]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-['Geist'] transition-colors ${
                          isSelected
                            ? 'bg-[#e9c349] text-[#131412] font-semibold'
                            : 'bg-[#1f201e] text-[#e0bfbf] hover:bg-[#2a2a28]'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleGenerateItinerary}
                disabled={isGeneratingPlan}
                className="w-full py-4 bg-[#800020] text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#800020]/30 disabled:opacity-50 cursor-pointer"
              >
                {isGeneratingPlan ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Synthesizing Vedic Itinerary...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Sacred Itinerary
                  </>
                )}
              </button>
            </div>

            {/* Right Generated Preview Column */}
            <div className="lg:w-1/2 p-6 overflow-y-auto bg-[#131412] space-y-6">
              {generatedResult ? (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-['Geist'] uppercase tracking-wider font-semibold bg-[#e9c349]/20 text-[#e9c349] border border-[#e9c349]/30">
                        Generated by Divya AI
                      </span>
                      <h4 className="font-['Playfair_Display'] text-2xl text-[#ffdada] font-medium mt-2">
                        {generatedResult.title}
                      </h4>
                      <p className="text-xs font-['Geist'] text-[#e0bfbf] mt-1">
                        {generatedResult.summary}
                      </p>
                    </div>

                    <button
                      onClick={handleSaveToTrips}
                      className="px-4 py-2 bg-[#800020] text-[#ffdada] rounded-xl text-xs font-['Geist'] font-semibold uppercase tracking-wider hover:bg-[#ffb3b5] hover:text-[#680018] transition-colors flex items-center gap-1.5 shadow-md shrink-0"
                    >
                      {savedSuccess ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Saved!
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          Save To My Trips
                        </>
                      )}
                    </button>
                  </div>

                  {/* Day by day preview */}
                  <div className="space-y-4">
                    {generatedResult.days?.map((day: any, idx: number) => (
                      <div key={idx} className="bg-[#1b1c1a] p-4 rounded-2xl border border-[#584141]/20 space-y-3">
                        <div className="flex items-center gap-2 font-['Geist'] text-xs font-semibold text-[#ffb77a] uppercase tracking-wider">
                          <Calendar className="w-3.5 h-3.5" />
                          Day {day.day || idx + 1}: {day.title}
                        </div>

                        <div className="space-y-2.5 pl-2 border-l border-[#584141]/30">
                          {day.activities?.map((act: any, aIdx: number) => (
                            <div key={aIdx} className="text-xs font-['Geist'] space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[#e9c349] font-medium">{act.time}</span>
                                <span className="text-[#e4e2de] font-semibold">{act.title}</span>
                              </div>
                              <p className="text-[#e0bfbf]/80">{act.description}</p>
                              {act.tips && (
                                <div className="text-[11px] text-[#ffb3b5] bg-[#800020]/20 px-2 py-0.5 rounded inline-block">
                                  Tip: {act.tips}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Packing Wisdom */}
                  {generatedResult.packingWisdom && (
                    <div className="bg-[#1f201e] p-4 rounded-2xl border border-[#584141]/20">
                      <div className="text-xs font-semibold text-[#e9c349] uppercase tracking-wider mb-2 font-['Geist']">
                        Essential Pilgrimage Etiquette
                      </div>
                      <ul className="list-disc list-inside text-xs font-['Geist'] text-[#e0bfbf] space-y-1">
                        {generatedResult.packingWisdom.map((p: string, pIdx: number) => (
                          <li key={pIdx}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#1f201e] flex items-center justify-center text-[#ffb77a]">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl text-[#e4e2de]">
                    Ready to Craft Your Sacred Yatra
                  </h4>
                  <p className="text-xs font-['Geist'] text-[#e0bfbf] max-w-sm">
                    Select your preferences on the left and click "Generate Sacred Itinerary" to receive a tailored, spiritually authentic day-by-day pilgrimage blueprint.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
