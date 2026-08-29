import React, { useState, useEffect, useRef } from 'react';
import { Temple } from '../types';
import { ALL_TEMPLES } from '../data/temples';
import { getMantraForDeity, SacredMantra } from '../data/mantras';
import {
  X,
  Sparkles,
  Flame,
  Flower2,
  Bell,
  Heart,
  Volume2,
  VolumeX,
  RotateCcw,
  Check,
  Share2,
  RefreshCw,
  Bookmark,
  ChevronRight,
} from 'lucide-react';

interface VirtualOfferingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTemple?: Temple | null;
}

type OfferingType = 'diya' | 'flowers' | 'bell' | 'naivedyam';
type FlowerType = 'marigold' | 'lotus' | 'hibiscus' | 'bilva';

interface PersonalizedBlessing {
  devotee: string;
  temple: string;
  deity: string;
  sanskritMantra: string;
  transliteration: string;
  meaning: string;
  personalizedMessage: string;
  recommendedChantCount: number;
  auspiciousTime?: string;
  sadhanaTip?: string;
}

export const VirtualOfferingModal: React.FC<VirtualOfferingModalProps> = ({
  isOpen,
  onClose,
  initialTemple,
}) => {
  const [selectedTemple, setSelectedTemple] = useState<Temple>(
    initialTemple || ALL_TEMPLES[0]
  );
  const [devoteeName, setDevoteeName] = useState<string>('Devotee');
  const [sankalpa, setSankalpa] = useState<string>('Inner Peace & Spiritual Well-being');
  const [activeOffering, setActiveOffering] = useState<OfferingType>('diya');
  const [selectedFlower, setSelectedFlower] = useState<FlowerType>('marigold');

  // Ritual State
  const [isDiyaLit, setIsDiyaLit] = useState<boolean>(false);
  const [offeredFlowerCount, setOfferedFlowerCount] = useState<number>(0);
  const [bellRungCount, setBellRungCount] = useState<number>(0);
  const [isNaivedyamOffered, setIsNaivedyamOffered] = useState<boolean>(false);
  const [petals, setPetals] = useState<{ id: number; x: number; y: number; flower: FlowerType; rotation: number }[]>([]);

  // Generated Blessing state
  const [isLoadingBlessing, setIsLoadingBlessing] = useState<boolean>(false);
  const [blessing, setBlessing] = useState<PersonalizedBlessing | null>(null);
  const [step, setStep] = useState<'offering' | 'blessing'>('offering');

  // Japa Mala Counter
  const [japaCount, setJapaCount] = useState<number>(0);
  const [isChantingAudioPlaying, setIsChantingAudioPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (initialTemple) {
      setSelectedTemple(initialTemple);
    }
  }, [initialTemple]);

  // Reset ritual when temple changes
  const handleTempleChange = (temple: Temple) => {
    setSelectedTemple(temple);
    setIsDiyaLit(false);
    setOfferedFlowerCount(0);
    setBellRungCount(0);
    setIsNaivedyamOffered(false);
    setPetals([]);
    setBlessing(null);
    setStep('offering');
  };

  // Sound Synthesizer for Bell & Temple Chime
  const playSound = (type: 'bell' | 'chime' | 'flame') => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      if (type === 'bell') {
        // Resonant metallic temple bell chime
        const freqs = [587.33, 880, 1174.66, 1760]; // D5, A5, D6, A6 harmonics
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          const decay = 2.5 - idx * 0.4;
          gain.gain.setValueAtTime(0.18 / (idx + 1), ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + decay);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + decay);
        });
      } else if (type === 'flame') {
        // Warm subtle resonance
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(432, ctx.currentTime); // 432Hz Om resonance
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.2);
      } else {
        // Gentle chime
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(528, ctx.currentTime); // 528Hz Solfeggio
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.5);
      }
    } catch (e) {
      console.warn('Audio not available', e);
    }
  };

  // Perform Diya Lighting
  const handleLightDiya = () => {
    setIsDiyaLit(true);
    playSound('flame');
  };

  // Perform Flower Shower
  const handleOfferFlower = () => {
    setOfferedFlowerCount((prev) => prev + 1);
    playSound('chime');

    const newPetals = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: 25 + Math.random() * 50, // 25% to 75% width
      y: 10 + Math.random() * 30, // top shower
      flower: selectedFlower,
      rotation: Math.random() * 360,
    }));

    setPetals((prev) => [...prev.slice(-18), ...newPetals]);
  };

  // Ring Bell
  const handleRingBell = () => {
    setBellRungCount((prev) => prev + 1);
    playSound('bell');
  };

  // Offer Naivedyam
  const handleOfferNaivedyam = () => {
    setIsNaivedyamOffered(true);
    playSound('chime');
  };

  // Generate Personalized Blessing & Mantra
  const handleRequestBlessing = async () => {
    setIsLoadingBlessing(true);

    const fallbackMantra = getMantraForDeity(selectedTemple.deity, selectedTemple.name);

    try {
      const response = await fetch('/api/virtual-offering', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templeName: selectedTemple.name,
          deity: selectedTemple.deity,
          devoteeName: devoteeName || 'Devotee',
          sankalpa,
          offeringType: isDiyaLit ? 'Sacred Deepam & Pushpanjali' : 'Pushpanjali & Arpan',
        }),
      });

      const data = await response.json();
      if (data.success && data.blessing) {
        setBlessing(data.blessing);
      } else {
        setBlessing({
          devotee: devoteeName || 'Devotee',
          temple: selectedTemple.name,
          deity: selectedTemple.deity,
          sanskritMantra: fallbackMantra.sanskrit,
          transliteration: fallbackMantra.transliteration,
          meaning: fallbackMantra.meaning,
          personalizedMessage: fallbackMantra.blessingPhalam,
          recommendedChantCount: fallbackMantra.recommendedChants,
          auspiciousTime: 'Brahma Muhurta (04:30 AM - 06:00 AM) or Pradosha Sandhya',
        });
      }
    } catch (err) {
      setBlessing({
        devotee: devoteeName || 'Devotee',
        temple: selectedTemple.name,
        deity: selectedTemple.deity,
        sanskritMantra: fallbackMantra.sanskrit,
        transliteration: fallbackMantra.transliteration,
        meaning: fallbackMantra.meaning,
        personalizedMessage: fallbackMantra.blessingPhalam,
        recommendedChantCount: fallbackMantra.recommendedChants,
        auspiciousTime: 'Brahma Muhurta or Evening Aarti Hour',
      });
    } finally {
      setIsLoadingBlessing(false);
      setStep('blessing');
      setJapaCount(0);
    }
  };

  // Text-to-speech pronunciation of the sacred mantra
  const handlePronounceMantra = () => {
    if (!blessing) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = `${blessing.transliteration}. ${blessing.meaning}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.85;
      utterance.pitch = 0.95;
      utterance.onstart = () => setIsChantingAudioPlaying(true);
      utterance.onend = () => setIsChantingAudioPlaying(false);
      utterance.onerror = () => setIsChantingAudioPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!isOpen) return null;

  const flowerColors: Record<FlowerType, { name: string; color: string; icon: string }> = {
    marigold: { name: 'Genda (Marigold)', color: '#ff9900', icon: '🌸' },
    lotus: { name: 'Kamal (Pink Lotus)', color: '#ff6699', icon: '🪷' },
    hibiscus: { name: 'Japa (Red Hibiscus)', color: '#e60000', icon: '🌺' },
    bilva: { name: 'Bilva Patra (Trifoliate)', color: '#44aa44', icon: '🌿' },
  };

  const sankalpaOptions = [
    'Inner Peace & Spiritual Well-being',
    'Health, Healing & Longevity',
    'Moksha & Divine Devotion',
    'Family Prosperity & Kalyan',
    'Removal of Obstacles (Sankat Nivaran)',
    'Wisdom, Studies & Spiritual Discernment',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="bg-[#1b1c1a] border border-[#584141]/40 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#584141]/20 bg-[#131412]/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#800020]/40 border border-[#ffb3b5]/30 flex items-center justify-center text-[#e9c349]">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-['Geist'] uppercase tracking-widest text-[#e9c349] font-semibold">
                Sacred Digital Puja & Arpan
              </span>
              <h2 className="font-['Playfair_Display'] text-2xl text-[#ffdada] font-medium">
                Virtual Temple Offering
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#131412] border border-[#584141]/40 text-[#e0bfbf] hover:bg-[#800020] hover:text-[#ffdada] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content View: Step 1 Offering or Step 2 Blessing */}
        {step === 'offering' ? (
          <div className="p-6 sm:p-8 space-y-8">
            {/* Temple Selector & Devotee Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Select Temple */}
              <div className="md:col-span-6 space-y-1.5">
                <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
                  Select Holy Sanctum
                </label>
                <select
                  value={selectedTemple.id}
                  onChange={(e) => {
                    const t = ALL_TEMPLES.find((item) => item.id === e.target.value);
                    if (t) handleTempleChange(t);
                  }}
                  className="w-full bg-[#131412] border border-[#584141]/40 rounded-xl px-4 py-2.5 text-xs text-[#e4e2de] focus:outline-none focus:border-[#ffdada]"
                >
                  {ALL_TEMPLES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} — {t.deity} ({t.city})
                    </option>
                  ))}
                </select>
              </div>

              {/* Devotee Name */}
              <div className="md:col-span-6 space-y-1.5">
                <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
                  Devotee Name (Yajamana)
                </label>
                <input
                  type="text"
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  placeholder="Enter your name or family name..."
                  className="w-full bg-[#131412] border border-[#584141]/40 rounded-xl px-4 py-2.5 text-xs text-[#e4e2de] focus:outline-none focus:border-[#ffdada]"
                />
              </div>
            </div>

            {/* Sacred Sanctum Altar Visual Stage */}
            <div className="relative h-[320px] sm:h-[380px] rounded-3xl overflow-hidden border border-[#584141]/40 shadow-2xl bg-[#0d0e0c]">
              {/* Temple Background */}
              <img
                src={selectedTemple.image}
                alt={selectedTemple.name}
                className="w-full h-full object-cover opacity-40 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131412] via-[#131412]/60 to-transparent" />

              {/* Falling Petals Particle Layer */}
              {petals.map((p) => (
                <div
                  key={p.id}
                  className="absolute pointer-events-none transition-all duration-1000 ease-out text-xl sm:text-2xl animate-bounce"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    transform: `rotate(${p.rotation}deg)`,
                  }}
                >
                  {flowerColors[p.flower].icon}
                </div>
              ))}

              {/* Floating Bell at Top */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <button
                  onClick={handleRingBell}
                  className="p-3.5 rounded-full bg-[#1f201e]/80 backdrop-blur-md border border-[#e9c349]/50 text-[#e9c349] hover:scale-110 active:scale-95 transition-transform shadow-lg shadow-[#e9c349]/20 group cursor-pointer"
                  title="Ring Sanctum Temple Bell"
                >
                  <Bell className={`w-7 h-7 ${bellRungCount > 0 ? 'animate-wiggle' : ''}`} />
                </button>
                <span className="text-[10px] font-['Geist'] text-[#ffdada] mt-1 bg-[#131412]/80 px-2 py-0.5 rounded-full border border-[#584141]/30">
                  Ring Bell ({bellRungCount})
                </span>
              </div>

              {/* Sanctum Details Overlay */}
              <div className="absolute top-6 left-6 max-w-xs">
                <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] uppercase tracking-widest bg-[#800020] text-[#ffdada] border border-[#ffb3b5]/30">
                  {selectedTemple.deity}
                </span>
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl text-[#ffdada] font-medium mt-1 drop-shadow-md">
                  {selectedTemple.name}
                </h3>
                <p className="text-xs text-[#e0bfbf]">{selectedTemple.city}, {selectedTemple.state}</p>
              </div>

              {/* Central Altar Offering Podium */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                {/* Diya Lighting Stage */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                    {/* Flame Aura Glow */}
                    {isDiyaLit && (
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-t from-[#e9c349] to-[#ffb77a] rounded-full blur-xl opacity-80 animate-pulse pointer-events-none" />
                    )}

                    {/* Animated Diya Vessel */}
                    <button
                      onClick={handleLightDiya}
                      className={`relative w-20 h-20 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 cursor-pointer ${
                        isDiyaLit
                          ? 'bg-[#800020]/90 border-2 border-[#e9c349] shadow-2xl shadow-[#e9c349]/50 scale-105'
                          : 'bg-[#1f201e]/80 border border-[#584141]/50 hover:border-[#ffdada]/60'
                      }`}
                    >
                      {isDiyaLit ? (
                        <>
                          {/* Burning Flame Graphic */}
                          <div className="w-5 h-8 bg-gradient-to-t from-[#e67e22] via-[#f1c40f] to-[#ffffff] rounded-full blur-[0.5px] animate-pulse -mt-2 shadow-inner" />
                          <span className="text-[10px] font-['Geist'] font-bold text-[#ffdada] mt-1 tracking-wider uppercase">
                            DIYA LIT
                          </span>
                        </>
                      ) : (
                        <>
                          <Flame className="w-6 h-6 text-[#e0bfbf]/60 group-hover:text-[#ffdada]" />
                          <span className="text-[9px] font-['Geist'] text-[#ffdada] mt-1 font-semibold uppercase">
                            Light Diya
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Offering Summary Counter */}
                <div className="bg-[#131412]/90 backdrop-blur-md p-3.5 rounded-2xl border border-[#584141]/30 text-right space-y-1">
                  <div className="text-[11px] font-['Geist'] text-[#e9c349] font-semibold flex items-center justify-end gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Puja Offerings
                  </div>
                  <div className="text-xs font-['Geist'] text-[#e0bfbf] space-y-0.5">
                    <div>🪔 Deepam: {isDiyaLit ? 'Illuminated ☀️' : 'Unlit'}</div>
                    <div>🌸 Pushpanjali: {offeredFlowerCount} Flowers</div>
                    <div>🔔 Bell Chimes: {bellRungCount}</div>
                    {isNaivedyamOffered && <div>🥥 Prasad: Offered</div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Offering Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Button 1: Light Diya */}
              <button
                onClick={handleLightDiya}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isDiyaLit
                    ? 'bg-[#800020]/40 border-[#e9c349] text-[#ffdada]'
                    : 'bg-[#131412] border-[#584141]/30 hover:border-[#ffb77a]/50 text-[#e4e2de]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Flame className="w-5 h-5 text-[#e9c349]" />
                  {isDiyaLit && <Check className="w-4 h-4 text-emerald-400" />}
                </div>
                <div>
                  <div className="text-xs font-semibold font-['Geist']">
                    {isDiyaLit ? 'Deepam Shining' : 'Light Sacred Diya'}
                  </div>
                  <span className="text-[10px] text-[#e0bfbf]/70">Ghee wick offering</span>
                </div>
              </button>

              {/* Button 2: Pushpanjali / Flowers */}
              <button
                onClick={handleOfferFlower}
                className="p-4 rounded-2xl bg-[#131412] border border-[#584141]/30 hover:border-[#ffb77a]/50 text-[#e4e2de] text-left transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <Flower2 className="w-5 h-5 text-[#ffb3b5]" />
                  <span className="text-[11px] font-bold text-[#e9c349]">+{offeredFlowerCount}</span>
                </div>
                <div>
                  <div className="text-xs font-semibold font-['Geist']">Offer Flowers</div>
                  <span className="text-[10px] text-[#e0bfbf]/70">Click to shower petals</span>
                </div>
              </button>

              {/* Button 3: Ring Temple Bell */}
              <button
                onClick={handleRingBell}
                className="p-4 rounded-2xl bg-[#131412] border border-[#584141]/30 hover:border-[#e9c349]/50 text-[#e4e2de] text-left transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <Bell className="w-5 h-5 text-[#e9c349]" />
                  <span className="text-[11px] font-bold text-[#e9c349]">+{bellRungCount}</span>
                </div>
                <div>
                  <div className="text-xs font-semibold font-['Geist']">Ghanta Vadan</div>
                  <span className="text-[10px] text-[#e0bfbf]/70">Ring sanctum bell</span>
                </div>
              </button>

              {/* Button 4: Naivedyam */}
              <button
                onClick={handleOfferNaivedyam}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isNaivedyamOffered
                    ? 'bg-[#800020]/40 border-[#ffb77a] text-[#ffdada]'
                    : 'bg-[#131412] border-[#584141]/30 hover:border-[#ffb77a]/50 text-[#e4e2de]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl">🥥</span>
                  {isNaivedyamOffered && <Check className="w-4 h-4 text-emerald-400" />}
                </div>
                <div>
                  <div className="text-xs font-semibold font-['Geist']">Offer Naivedyam</div>
                  <span className="text-[10px] text-[#e0bfbf]/70">Prasad & Fruit Arpan</span>
                </div>
              </button>
            </div>

            {/* Select Flower Choice Chips */}
            <div className="space-y-2">
              <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider">
                Select Flower Specie for Pushpanjali
              </label>
              <div className="flex flex-wrap gap-2">
                {(['marigold', 'lotus', 'hibiscus', 'bilva'] as FlowerType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setSelectedFlower(f);
                      handleOfferFlower();
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-['Geist'] flex items-center gap-1.5 transition-colors ${
                      selectedFlower === f
                        ? 'bg-[#800020] text-[#ffdada] font-semibold border border-[#ffb3b5]/40 shadow-sm'
                        : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
                    }`}
                  >
                    <span>{flowerColors[f].icon}</span>
                    <span>{flowerColors[f].name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sankalpa (Intention / Prayer) Selector */}
            <div className="space-y-2">
              <label className="text-xs font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-wider flex items-center justify-between">
                <span>Sacred Intention / Sankalpa</span>
                <span className="text-[10px] text-[#e9c349]">Vedic Resolve</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sankalpaOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSankalpa(opt)}
                    className={`p-3 rounded-xl text-xs font-['Geist'] text-left transition-colors flex items-center gap-2 ${
                      sankalpa === opt
                        ? 'bg-[#800020]/60 text-[#ffdada] border border-[#ffb3b5]/50 font-medium'
                        : 'bg-[#131412] text-[#e0bfbf] hover:bg-[#2a2a28]'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#e9c349] shrink-0" />
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Complete Puja & Receive Personalized Mantra Trigger */}
            <div className="pt-2">
              <button
                onClick={handleRequestBlessing}
                disabled={isLoadingBlessing}
                className="w-full py-4 bg-[#800020] text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center justify-center gap-2.5 shadow-xl shadow-[#800020]/40 disabled:opacity-50 cursor-pointer"
              >
                {isLoadingBlessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#e9c349]" />
                    <span>Consecrating Offerings & Invoking Vedic Mantra...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#e9c349]" />
                    <span>Complete Offering & Receive Personalized Mantra</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Personalized Mantra & Blessing Card */
          <div className="p-6 sm:p-8 space-y-8 animate-in fade-in duration-300">
            {/* Top Blessed Badge */}
            <div className="bg-[#131412] p-6 rounded-3xl border border-[#e9c349]/30 relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#e9c349]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#584141]/20 pb-4">
                <div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-['Geist'] uppercase tracking-widest font-semibold bg-[#e9c349]/20 text-[#e9c349] border border-[#e9c349]/30">
                    Divine Darshan & Prasad
                  </span>
                  <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#ffdada] font-medium mt-2">
                    Blessing for {blessing?.devotee}
                  </h3>
                  <p className="text-xs font-['Geist'] text-[#e0bfbf]">
                    Consecrated at {blessing?.temple} • {blessing?.deity}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePronounceMantra}
                    className="px-3.5 py-2 rounded-xl bg-[#1f201e] border border-[#584141]/40 text-[#ffdada] hover:bg-[#800020] text-xs font-['Geist'] flex items-center gap-2 transition-colors cursor-pointer"
                    title="Listen to Mantra Chanting"
                  >
                    {isChantingAudioPlaying ? (
                      <Volume2 className="w-4 h-4 text-[#e9c349] animate-pulse" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#ffb77a]" />
                    )}
                    <span>Listen Mantra</span>
                  </button>
                </div>
              </div>

              {/* Personalized Message */}
              <div className="p-4 rounded-2xl bg-[#1b1c1a] border border-[#584141]/20">
                <p className="text-sm font-['Geist'] text-[#ffdada] leading-relaxed italic">
                  "{blessing?.personalizedMessage}"
                </p>
              </div>

              {/* Illuminated Sanskrit Mantra Box */}
              <div className="p-6 rounded-2xl bg-[#0d0e0c] border border-[#e9c349]/40 space-y-3 shadow-inner">
                <div className="flex items-center justify-between text-[11px] font-['Geist'] uppercase tracking-wider text-[#e9c349] font-semibold">
                  <span>Devanagari Sacred Mantra</span>
                  <span>108 Recitations</span>
                </div>

                <div className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#ffdada] font-semibold text-center py-2 tracking-wide leading-relaxed">
                  {blessing?.sanskritMantra}
                </div>

                <div className="text-center font-['Geist'] text-xs text-[#ffb77a] font-medium tracking-wide">
                  {blessing?.transliteration}
                </div>

                <div className="pt-3 border-t border-[#584141]/30 text-xs font-['Geist'] text-[#e0bfbf] leading-relaxed">
                  <strong className="text-[#ffdada] block mb-1">Spiritual Meaning:</strong>
                  {blessing?.meaning}
                </div>
              </div>
            </div>

            {/* Interactive Japa Mala Counter */}
            <div className="bg-[#131412] p-6 rounded-3xl border border-[#584141]/20 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-['Playfair_Display'] text-lg text-[#ffdada] font-medium">
                    Digital Japa Mala (Mantra Counter)
                  </h4>
                  <p className="text-xs font-['Geist'] text-[#e0bfbf]">
                    Click to count your meditative recitations for inner peace.
                  </p>
                </div>

                <button
                  onClick={() => setJapaCount(0)}
                  className="text-xs text-[#e0bfbf]/60 hover:text-[#ffdada] flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#1b1c1a] p-5 rounded-2xl border border-[#584141]/20">
                {/* Visual Bead Circle */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      setJapaCount((prev) => prev + 1);
                      playSound('chime');
                    }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-[#800020] to-[#b3002d] text-[#ffdada] flex flex-col items-center justify-center shadow-lg shadow-[#800020]/40 active:scale-95 transition-transform hover:scale-105 cursor-pointer"
                  >
                    <span className="font-['Playfair_Display'] text-2xl font-bold">{japaCount}</span>
                    <span className="text-[9px] uppercase font-['Geist'] font-semibold">Chant</span>
                  </button>

                  <div className="space-y-1">
                    <div className="text-xs font-['Geist'] text-[#ffdada] font-medium">
                      Chant Progress: {japaCount} / 108
                    </div>
                    {/* Progress Bar */}
                    <div className="w-48 sm:w-64 h-2 bg-[#131412] rounded-full overflow-hidden border border-[#584141]/30">
                      <div
                        className="h-full bg-gradient-to-r from-[#e9c349] to-[#ffb77a] transition-all duration-300"
                        style={{ width: `${Math.min(100, (japaCount / 108) * 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-[#e0bfbf]/60">
                      {japaCount >= 108 ? '🎉 Auspicious 108 Japa Completed!' : `${108 - japaCount} chants remaining for full mala`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setJapaCount((prev) => prev + 1);
                    playSound('chime');
                  }}
                  className="px-5 py-3 bg-[#131412] border border-[#e9c349]/40 text-[#e9c349] hover:bg-[#e9c349]/10 rounded-xl text-xs font-['Geist'] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Count (+1)
                </button>
              </div>
            </div>

            {/* Actions: Offer at Another Temple or Close */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => {
                  setStep('offering');
                  setIsDiyaLit(false);
                  setOfferedFlowerCount(0);
                  setBellRungCount(0);
                  setIsNaivedyamOffered(false);
                  setPetals([]);
                }}
                className="flex-1 py-4 bg-[#800020] text-[#ffdada] rounded-2xl font-['Geist'] text-xs font-semibold uppercase tracking-widest hover:bg-[#ffb3b5] hover:text-[#680018] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Flame className="w-4 h-4 text-[#e9c349]" />
                Perform Another Sacred Offering
              </button>

              <button
                onClick={onClose}
                className="px-8 py-4 rounded-2xl border border-[#584141]/40 text-[#e0bfbf] hover:text-[#e4e2de] hover:bg-[#2a2a28] font-['Geist'] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
