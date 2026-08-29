import React, { useState } from 'react';
import { NavPage, Destination, Temple, SavedTrip, DayItinerary } from './types';
import { DESTINATIONS } from './data/destinations';
import { ALL_TEMPLES } from './data/temples';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { YatraPlannerView } from './components/YatraPlannerView';
import { TemplesView } from './components/TemplesView';
import { FestivalsView } from './components/FestivalsView';
import { MyTripsView } from './components/MyTripsView';
import { TempleDetailModal } from './components/TempleDetailModal';
import { InteractiveMapModal } from './components/InteractiveMapModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AudioChantPlayer } from './components/AudioChantPlayer';
import { VirtualOfferingModal } from './components/VirtualOfferingModal';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<NavPage>('explore');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>('varanasi');
  const [selectedTempleForDetail, setSelectedTempleForDetail] = useState<Temple | null>(null);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isVirtualOfferingOpen, setIsVirtualOfferingOpen] = useState<boolean>(false);
  const [selectedTempleForOffering, setSelectedTempleForOffering] = useState<Temple | null>(null);

  // Initial saved trips state with authentic Varanasi pilgrimage
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([
    {
      id: 'trip-vns-1',
      destination: 'Varanasi',
      title: '3-Day Kashi Moksha & Ganga Aarti Yatra',
      startDate: '2025-10-15',
      endDate: '2025-10-18',
      days: 3,
      devotees: 2,
      status: 'upcoming',
      checklist: [
        { id: 'c1', text: 'Kashi Vishwanath Sugam Darshan E-pass & ID card', completed: true },
        { id: 'c2', text: 'Pure cotton dhoti / kurta & modest temple attire', completed: true },
        { id: 'c3', text: 'Pure copper Ganga Jal Kalash / container', completed: false },
        { id: 'c4', text: 'Slip-on footwear for easy removal at temple thresholds', completed: false },
        { id: 'c5', text: 'Pre-booked sunset wooden boat for Dashashwamedh Aarti', completed: true },
        { id: 'c6', text: 'Small pouch for coins & dakshina during Deepdaan', completed: false },
      ],
      itinerary: DESTINATIONS[0].itinerary,
    },
  ]);

  const currentDestination =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) || DESTINATIONS[0];

  const handleSaveGeneratedTrip = (tripData: {
    destination: string;
    title: string;
    days: number;
    itinerary: DayItinerary[];
  }) => {
    const newTrip: SavedTrip = {
      id: `trip-${Date.now()}`,
      destination: tripData.destination,
      title: tripData.title,
      startDate: '2025-11-01',
      endDate: '2025-11-04',
      days: tripData.days,
      devotees: 2,
      status: 'upcoming',
      checklist: [
        { id: 'c1', text: 'Temple entry reservations & Photo IDs', completed: false },
        { id: 'c2', text: 'Traditional modest attire (Dhoti/Kurta/Saree)', completed: false },
        { id: 'c3', text: 'Prasad container & Ganga Jal canister', completed: false },
        { id: 'c4', text: 'Slip-on footwear & socks', completed: false },
      ],
      itinerary: tripData.itinerary,
    };

    setSavedTrips((prev) => [newTrip, ...prev]);
  };

  const handleDeleteTrip = (tripId: string) => {
    setSavedTrips((prev) => prev.filter((t) => t.id !== tripId));
  };

  const handleToggleChecklist = (tripId: string, itemIndex: number) => {
    setSavedTrips((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        const updatedChecklist = [...trip.checklist];
        updatedChecklist[itemIndex] = {
          ...updatedChecklist[itemIndex],
          completed: !updatedChecklist[itemIndex].completed,
        };
        return { ...trip, checklist: updatedChecklist };
      })
    );
  };

  const handlePlanForTemple = (templeName: string) => {
    setIsAiAssistantOpen(true);
  };

  const handleOpenVirtualOffering = (temple?: Temple) => {
    setSelectedTempleForOffering(temple || null);
    setIsVirtualOfferingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#131412] text-[#e4e2de] flex flex-col font-['Geist'] antialiased selection:bg-[#800020] selection:text-[#ffdada]">
      {/* Top Fixed Header */}
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedDestinationId={selectedDestinationId}
        onSelectDestination={(id) => {
          setSelectedDestinationId(id);
        }}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        onOpenVirtualOffering={() => handleOpenVirtualOffering()}
        isPlayingAudio={isPlayingAudio}
        onToggleAudio={() => setIsPlayingAudio(!isPlayingAudio)}
      />

      {/* Main Dynamic Viewport */}
      <main className="flex-1 w-full pt-20">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectDestination={(id) => {
              setSelectedDestinationId(id);
            }}
            onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            onOpenVirtualOffering={() => handleOpenVirtualOffering()}
          />
        )}

        {currentPage === 'explore' && (
          <ExploreView
            destination={currentDestination}
            onSelectDestination={(id) => setSelectedDestinationId(id)}
            onOpenTempleDetail={(temple) => setSelectedTempleForDetail(temple)}
            onOpenAiPlanner={() => setIsAiAssistantOpen(true)}
            onOpenMapModal={() => setIsMapModalOpen(true)}
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPerformOffering={(temple) => handleOpenVirtualOffering(temple)}
          />
        )}

        {currentPage === 'yatra-planner' && (
          <YatraPlannerView
            onSaveTrip={handleSaveGeneratedTrip}
            onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
          />
        )}

        {currentPage === 'temples' && (
          <TemplesView
            onOpenTempleDetail={(temple) => setSelectedTempleForDetail(temple)}
            onPlanForTemple={handlePlanForTemple}
            onPerformOffering={(temple) => handleOpenVirtualOffering(temple)}
          />
        )}

        {currentPage === 'festivals' && (
          <FestivalsView
            onPlanTripForFestival={(festName) => {
              setIsAiAssistantOpen(true);
            }}
          />
        )}

        {currentPage === 'my-trips' && (
          <MyTripsView
            savedTrips={savedTrips}
            onDeleteTrip={handleDeleteTrip}
            onToggleChecklist={handleToggleChecklist}
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAiPlanner={() => setIsAiAssistantOpen(true)}
          />
        )}
      </main>

      {/* Global Modals */}
      {/* 1. Temple Details Popup */}
      <TempleDetailModal
        temple={selectedTempleForDetail}
        onClose={() => setSelectedTempleForDetail(null)}
        onPlanTrip={(templeName) => {
          setSelectedTempleForDetail(null);
          setIsAiAssistantOpen(true);
        }}
        onPerformOffering={(temple) => {
          handleOpenVirtualOffering(temple);
        }}
      />

      {/* 2. Interactive Sacred Map Modal */}
      {isMapModalOpen && (
        <InteractiveMapModal
          destination={currentDestination}
          onClose={() => setIsMapModalOpen(false)}
          onSelectTemple={(templeId) => {
            const temple = ALL_TEMPLES.find((t) => t.id === templeId);
            if (temple) setSelectedTempleForDetail(temple);
          }}
        />
      )}

      {/* 3. AI Spiritual Companion & Generator Modal */}
      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        currentDestination={currentDestination}
        onSaveGeneratedTrip={(tripData) => {
          handleSaveGeneratedTrip(tripData);
        }}
      />

      {/* 4. Virtual Digital Offering & Personalized Mantra Modal */}
      <VirtualOfferingModal
        isOpen={isVirtualOfferingOpen}
        onClose={() => setIsVirtualOfferingOpen(false)}
        initialTemple={selectedTempleForOffering}
      />

      {/* 5. Ambient Sacred Soundscape Player */}
      <AudioChantPlayer
        isPlaying={isPlayingAudio}
        onToggle={() => setIsPlayingAudio(!isPlayingAudio)}
      />

      {/* Global Footer */}
      <Footer
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />
    </div>
  );
};

export default App;
