import React, { useState } from 'react';
import { NavPage } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { Sparkles, User, Menu, X, MapPin, Volume2, VolumeX, Moon, Flame } from 'lucide-react';

interface HeaderProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  selectedDestinationId: string;
  onSelectDestination: (id: string) => void;
  onOpenAiAssistant: () => void;
  onOpenVirtualOffering?: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  selectedDestinationId,
  onSelectDestination,
  onOpenAiAssistant,
  onOpenVirtualOffering,
  isPlayingAudio,
  onToggleAudio,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  const currentDest = DESTINATIONS.find((d) => d.id === selectedDestinationId) || DESTINATIONS[0];

  const navItems: { id: NavPage; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'explore', label: 'EXPLORE' },
    { id: 'yatra-planner', label: 'YATRA PLANNER' },
    { id: 'temples', label: 'TEMPLES' },
    { id: 'festivals', label: 'FESTIVALS' },
    { id: 'my-trips', label: 'MY TRIPS' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#131412]/90 backdrop-blur-xl border-b border-[#584141]/20 transition-all duration-300">
      <div className="h-20 max-w-[1280px] mx-auto px-5 lg:px-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#800020] to-[#d7790d] p-[1px] shadow-lg shadow-[#800020]/30 flex items-center justify-center">
            <div className="w-full h-full bg-[#131412] rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#ffb77a] text-[22px]">temple_hindu</span>
            </div>
          </div>
          <span className="font-['Playfair_Display'] text-[24px] md:text-[28px] font-medium tracking-wide text-[#e4e2de]">
            Divya Yatra
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-8 h-full">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`font-['Geist'] text-[12px] font-semibold tracking-[0.1em] uppercase py-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#ffdada] border-b-2 border-[#ffdada]'
                    : 'text-[#e0bfbf]/70 hover:text-[#e4e2de]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Quick Destination Switcher (visible on Explore page) */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setDestDropdownOpen(!destDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#584141]/40 bg-[#1b1c1a]/80 text-[#e4e2de] hover:border-[#ffb77a]/50 text-xs font-['Geist'] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ffb77a]" />
              <span className="truncate max-w-[100px]">{currentDest.name}</span>
              <span className="material-symbols-outlined text-[16px] text-[#e0bfbf]">arrow_drop_down</span>
            </button>

            {destDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#1b1c1a] border border-[#584141]/30 rounded-2xl shadow-2xl p-2 z-50">
                <div className="text-[10px] font-semibold text-[#e0bfbf]/60 uppercase tracking-widest px-3 py-1.5">
                  Sacred Destinations
                </div>
                {DESTINATIONS.map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => {
                      onSelectDestination(dest.id);
                      setDestDropdownOpen(false);
                      if (currentPage !== 'explore') onNavigate('explore');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      dest.id === selectedDestinationId
                        ? 'bg-[#800020]/40 text-[#ffdada] font-medium'
                        : 'text-[#e4e2de] hover:bg-[#2a2a28]'
                    }`}
                  >
                    <span>{dest.name}</span>
                    <span className="text-[10px] text-[#ffb77a]">{dest.state}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Ambient Vedic Soundscape Button */}
          <button
            onClick={onToggleAudio}
            title={isPlayingAudio ? 'Mute Sacred Ambient Sound' : 'Play Sacred Ambient Sound'}
            className="w-9 h-9 rounded-full bg-[#1b1c1a] border border-[#584141]/30 text-[#ffb77a] flex items-center justify-center hover:bg-[#2a2a28] transition-colors"
          >
            {isPlayingAudio ? (
              <Volume2 className="w-4 h-4 text-[#e9c349] animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#e0bfbf]/60" />
            )}
          </button>

          {/* Virtual Offering / Digital Puja Button */}
          {onOpenVirtualOffering && (
            <button
              onClick={onOpenVirtualOffering}
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full border border-[#800020]/80 bg-gradient-to-r from-[#800020]/80 to-[#a81335]/80 text-[#ffdada] hover:bg-[#800020] hover:border-[#ffdada]/60 transition-all shadow-sm shadow-[#800020]/30 cursor-pointer"
              title="Perform Sacred Digital Puja & Receive Mantra"
            >
              <Flame className="w-3.5 h-3.5 text-[#e9c349]" />
              <span className="text-[11px] sm:text-[12px] font-['Geist'] font-semibold tracking-[0.08em] uppercase hidden sm:inline">
                OFFERING
              </span>
            </button>
          )}

          {/* AI Assistant Button */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-[#e9c349]/30 bg-[#cca730]/10 text-[#e9c349] hover:bg-[#cca730]/20 hover:border-[#e9c349]/60 transition-all shadow-sm shadow-[#cca730]/10 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            <span className="text-[11px] sm:text-[12px] font-['Geist'] font-semibold tracking-[0.1em] uppercase hidden md:inline">
              AI ASSISTANT
            </span>
          </button>

          {/* Profile Avatar */}
          <button
            onClick={() => onNavigate('my-trips')}
            title="My Sacred Trips & Profile"
            className="w-9 h-9 rounded-full bg-[#ffb3b5] hover:bg-[#ffdada] text-[#680018] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer shadow-md"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-9 h-9 rounded-full bg-[#1b1c1a] border border-[#584141]/30 flex items-center justify-center text-[#e4e2de]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#131412] border-b border-[#584141]/30 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-[#584141]/20">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-xl text-xs font-['Geist'] font-semibold tracking-wider transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#800020] text-[#ffdada]'
                    : 'bg-[#1b1c1a] text-[#e0bfbf] hover:text-[#e4e2de]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <div className="text-[11px] font-semibold text-[#ffb77a] uppercase tracking-widest mb-2">
              Select Sacred Destination
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  onClick={() => {
                    onSelectDestination(dest.id);
                    setMobileMenuOpen(false);
                    onNavigate('explore');
                  }}
                  className={`px-3 py-2 rounded-lg text-xs text-left ${
                    dest.id === selectedDestinationId
                      ? 'bg-[#800020]/60 text-[#ffdada] font-medium border border-[#ffb3b5]/40'
                      : 'bg-[#1b1c1a] text-[#e4e2de]'
                  }`}
                >
                  {dest.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
