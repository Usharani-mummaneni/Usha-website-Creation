import React from 'react';
import { NavPage } from '../types';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAiAssistant }) => {
  return (
    <footer className="w-full bg-[#0e0e0d] py-[100px] border-t border-[#584141]/20 mt-auto">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand info */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="font-['Playfair_Display'] text-[32px] font-medium text-[#ffdada] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#ffb77a] text-[32px]">temple_hindu</span>
            Divya Yatra
          </div>
          <p className="text-[16px] font-['Geist'] text-[#e0bfbf] max-w-md leading-relaxed">
            Embark on a sacred journey through the soul of Bharat. Experience spiritual travel redefined by intelligent technology and ancient wisdom.
          </p>
          <div className="flex items-center gap-4 text-[#e0bfbf]">
            <button
              onClick={() => alert('Divya Yatra connects sacred pilgrims worldwide to all 12 Jyotirlingas, Char Dhams, and Shaktipeeths.')}
              className="w-10 h-10 rounded-full bg-[#1b1c1a] border border-[#584141]/30 flex items-center justify-center hover:text-[#ffb3b5] hover:border-[#ffb3b5]/40 transition-colors"
              title="Global Pilgrimage Network"
            >
              <span className="material-symbols-outlined text-[20px]">public</span>
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'Divya Yatra',
                    text: 'Plan your sacred pilgrimage across Bharat with Divya Yatra.',
                    url: window.location.href,
                  }).catch(() => {});
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Sacred link copied to clipboard!');
                }
              }}
              className="w-10 h-10 rounded-full bg-[#1b1c1a] border border-[#584141]/30 flex items-center justify-center hover:text-[#ffb3b5] hover:border-[#ffb3b5]/40 transition-colors"
              title="Share Portal"
            >
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
            <button
              onClick={onOpenAiAssistant}
              className="w-10 h-10 rounded-full bg-[#1b1c1a] border border-[#584141]/30 flex items-center justify-center hover:text-[#ffb3b5] hover:border-[#ffb3b5]/40 transition-colors"
              title="Spiritual Counsel"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="text-[12px] font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-[0.1em]">
            Navigation
          </h4>
          <nav className="flex flex-col gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Home & Sacred Circuits
            </button>
            <button
              onClick={() => onNavigate('explore')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Explore Destinations
            </button>
            <button
              onClick={() => onNavigate('yatra-planner')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              AI Yatra Planner
            </button>
            <button
              onClick={() => onNavigate('temples')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Temples Directory
            </button>
            <button
              onClick={() => onNavigate('festivals')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Sacred Festivals
            </button>
          </nav>
        </div>

        {/* Legal & Spiritual Guidelines */}
        <div className="space-y-4">
          <h4 className="text-[12px] font-['Geist'] font-semibold text-[#e4e2de] uppercase tracking-[0.1em]">
            Sacred Guidelines
          </h4>
          <nav className="flex flex-col gap-3">
            <button
              onClick={() => onOpenAiAssistant()}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Temple Etiquette & Attire
            </button>
            <button
              onClick={() => onOpenAiAssistant()}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Darshan Rules & Fasting
            </button>
            <button
              onClick={() => onNavigate('my-trips')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              My Saved Itineraries
            </button>
            <button
              onClick={() => alert('Divya Yatra safeguards your spiritual queries and privacy with reverence.')}
              className="text-left text-[15px] font-['Geist'] text-[#e0bfbf] hover:text-[#e4e2de] transition-colors"
            >
              Privacy & Sanctity
            </button>
          </nav>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 lg:px-16 mt-16 pt-8 border-t border-[#584141]/20 text-center text-[#e0bfbf]/60 text-sm font-['Geist']">
        © 2025 Divya Yatra Spiritual Portals. Dedicated to the eternal heritage of Bharat.
      </div>
    </footer>
  );
};
