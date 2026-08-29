import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Sparkles } from 'lucide-react';

interface AudioChantPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioChantPlayer: React.FC<AudioChantPlayerProps> = ({ isPlaying, onToggle }) => {
  const [selectedChant, setSelectedChant] = useState<'om' | 'temple-bell' | 'ganga-stream'>('om');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<any>(null);

  const chantNames = {
    om: '136.1 Hz Sacred Om Frequency',
    'temple-bell': 'Resonant Temple Bells & Tanpura',
    'ganga-stream': 'Ganges Stream & Ambient Drone',
  };

  useEffect(() => {
    if (isPlaying) {
      startSyntheticAudio(selectedChant);
    } else {
      stopSyntheticAudio();
    }

    return () => {
      stopSyntheticAudio();
    };
  }, [isPlaying, selectedChant]);

  const startSyntheticAudio = (type: string) => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }

      const ctx = audioCtxRef.current;
      if (!ctx) return;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      stopSyntheticAudio();

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.connect(ctx.destination);
      gainNodeRef.current = gain;

      // Base sacred Om frequency 136.1 Hz (the frequency of the cosmic Earth year)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(136.1, ctx.currentTime);

      // Add soft sub-harmonic resonance
      const oscSub = ctx.createOscillator();
      oscSub.type = 'triangle';
      oscSub.frequency.setValueAtTime(68.05, ctx.currentTime);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.04, ctx.currentTime);
      oscSub.connect(subGain);
      subGain.connect(gain);

      osc.connect(gain);
      osc.start();
      oscSub.start();
      oscillatorRef.current = osc;

      // Periodic gentle temple bell strike effect
      if (type === 'temple-bell') {
        intervalRef.current = setInterval(() => {
          if (!audioCtxRef.current || !isPlaying) return;
          try {
            const bellOsc = audioCtxRef.current.createOscillator();
            const bellGain = audioCtxRef.current.createGain();
            bellOsc.type = 'sine';
            bellOsc.frequency.setValueAtTime(852, audioCtxRef.current.currentTime);
            bellGain.gain.setValueAtTime(0.06, audioCtxRef.current.currentTime);
            bellGain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 3.0);
            bellOsc.connect(bellGain);
            bellGain.connect(audioCtxRef.current.destination);
            bellOsc.start();
            bellOsc.stop(audioCtxRef.current.currentTime + 3.2);
          } catch (e) {}
        }, 4000);
      }
    } catch (e) {
      console.warn('Audio Context creation warning', e);
    }
  };

  const stopSyntheticAudio = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch (e) {}
      oscillatorRef.current = null;
    }
  };

  if (!isPlaying) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 bg-[#1b1c1a]/95 backdrop-blur-xl border border-[#584141]/40 rounded-2xl p-3 shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
      <div className="w-8 h-8 rounded-full bg-[#800020]/40 border border-[#ffb3b5]/30 flex items-center justify-center text-[#ffb77a] animate-pulse">
        <Sparkles className="w-4 h-4" />
      </div>

      <div className="pr-2">
        <div className="text-[10px] font-['Geist'] text-[#e0bfbf]/60 uppercase tracking-widest font-semibold">
          Sacred Soundscape
        </div>
        <div className="text-xs font-['Geist'] font-medium text-[#ffdada]">
          {chantNames[selectedChant]}
        </div>
      </div>

      <div className="flex items-center gap-1 border-l border-[#584141]/30 pl-2">
        <button
          onClick={() => {
            const types: ('om' | 'temple-bell' | 'ganga-stream')[] = ['om', 'temple-bell', 'ganga-stream'];
            const nextIdx = (types.indexOf(selectedChant) + 1) % types.length;
            setSelectedChant(types[nextIdx]);
          }}
          title="Switch Vedic Soundscape"
          className="p-1.5 rounded-lg hover:bg-[#2a2a28] text-[#e0bfbf] text-xs font-['Geist'] transition-colors"
        >
          <Music className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onToggle}
          title="Stop Chants"
          className="p-1.5 rounded-lg hover:bg-[#800020] text-[#ffdada] transition-colors"
        >
          <Pause className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
