
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Header from './components/Header';
import Modal from './components/Modal';
import ProfileSelection from './components/ProfileSelection';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import WelcomeScreen from './components/WelcomeScreen';
import HomePage from './pages/HomePage';
import MyListPage from './pages/MyListPage';
import CategoryPage from './pages/CategoryPage';
import HireMePage from './pages/HireMePage';
import ResumePage from './pages/ResumePage';
import VoiceAssistantWidget from './components/VoiceAssistant/VoiceAssistantWidget';
import Chatbot from './components/Chatbot';
import ChatIcon from './components/icons/ChatIcon';
import { PortfolioAPI } from './services/portfolioService';


import { AudioProvider, useAudio } from './hooks/useAudio';
import { generateImageForItem } from './services/geminiService';
import { useKonamiCode } from './hooks/useKonamiCode';

// Easter Egg Components
import TerminalModal from './components/easter-eggs/TerminalModal';
import DesignModal from './components/easter-eggs/DesignModal';
import ChartModal from './components/easter-eggs/ChartModal';
import Toast from './components/easter-eggs/Toast';

import { PORTFOLIO_DATA, CURATED_PATHS, PROFILE_DATA, ALL_PROFILES } from './constants';
import { PortfolioItem, CuratedPath, Profile } from './types';

type AppState = 'welcome' | 'profileSelection' | 'loading' | 'portfolio';
const THEMES = ['dark', 'light', 'cyberpunk'];

const AppContent = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [curatedPath, setCuratedPath] = useState<CuratedPath | null>(null);
  
  const { isMuted, setIsMuted, playSound } = useAudio();
  const toggleMute = useCallback(() => setIsMuted(prev => !prev), [setIsMuted]);

  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [savedItems, setSavedItems] = useState<number[]>([]);
  
  const [isDevMode, setIsDevMode] = useState(false);
  const [modalAnimationOrigin, setModalAnimationOrigin] = useState<DOMRect | null>(null);
  
  const [generatedImages, setGeneratedImages] = useState<Record<number, string>>({});
  const [generatingImageId, setGeneratingImageId] = useState<number | null>(null);

  // Easter Egg States
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isDesignModalOpen, setIsDesignModalOpen] = useState(false);
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);
  
  const portfolioApiRef = useRef<PortfolioAPI | null>(null);
  
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  // Routing State
  const [route, setRoute] = useState(window.location.hash || '#/');
  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((path: string) => {
    window.location.hash = path;
  }, []);

  const triggerKonami = () => {
    setIsTerminalOpen(true);
    setIsDevMode(true);
    setToastMessage("Hacker Mode: 'Behind the Scenes' Enabled");
  };
  useKonamiCode(triggerKonami);

  const cycleTheme = useCallback(() => {
      setCurrentThemeIndex(prev => {
          const nextIndex = (prev + 1) % THEMES.length;
          setToastMessage(`Theme switched to: ${THEMES[nextIndex].charAt(0).toUpperCase() + THEMES[nextIndex].slice(1)}`);
          return nextIndex;
      });
  }, []);

  useEffect(() => {
      document.documentElement.className = THEMES[currentThemeIndex];
  }, [currentThemeIndex]);

  const curatedItems = useMemo(() => {
    if (!curatedPath) return [];
    return curatedPath.ids.map(id => PORTFOLIO_DATA.find(item => item.id === id)).filter(Boolean) as PortfolioItem[];
  }, [curatedPath]);
  
  const curatedPathIds = useMemo(() => curatedPath?.ids || [], [curatedPath]);
  
  const handleProfileSelect = (profile: Profile) => {
    playSound('click-sound');
    setSelectedProfile(profile);
    const path = CURATED_PATHS[profile.name] || CURATED_PATHS['Guest'];
    setCuratedPath(path);
    if (appState === 'profileSelection' || appState === 'welcome') {
      setAppState('loading');
    }
    handleNavigate('#/');
  };
  
  const handleCardClick = (item: PortfolioItem, cardElement: HTMLElement | null, options: { playSound?: boolean } = { playSound: true }) => {
    if (options.playSound) {
      playSound('click-sound');
    }
    if (cardElement) {
        setModalAnimationOrigin(cardElement.getBoundingClientRect());
    } else {
        setModalAnimationOrigin(null); // Reset for modal-to-modal navigation
    }
    setSelectedItem(item);
  };

  const openModalByItem = useCallback((item: PortfolioItem) => {
    handleCardClick(item, null, { playSound: false });
  }, []);

  useEffect(() => {
    if (!portfolioApiRef.current) {
        portfolioApiRef.current = new PortfolioAPI(openModalByItem, handleNavigate, setToastMessage);
        (window as any).portfolioAPI = portfolioApiRef.current;
    }
  }, [openModalByItem, handleNavigate]);


  const handleCloseModal = () => {
    setModalAnimationOrigin(null);
    setSelectedItem(null);
  };

  const handleToggleSave = (itemId: number) => {
    playSound('click-sound');
    setSavedItems(prev => 
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };
  
  const toggleDevMode = useCallback(() => setIsDevMode(prev => !prev), []);

  const handleSignOut = useCallback(() => {
    playSound('click-sound');
    setSelectedProfile(null);
    setCuratedPath(null);
    setSavedItems([]);
    setGeneratedImages({});
    setGeneratingImageId(null);
    setIsDevMode(false);
    setToastMessage('');
    setAppState('welcome');
    handleNavigate('#/');
  }, [playSound]);
  
  const handleGenerateImage = useCallback(async (item: PortfolioItem) => {
    playSound('click-sound');
    if (generatingImageId === item.id) return;
    setGeneratingImageId(item.id);
    try {
        const { imageUrl, isGlitch } = await generateImageForItem(item);
        setGeneratedImages(prev => ({ ...prev, [item.id]: imageUrl }));
        if (isGlitch) {
            setToastMessage("Model Hallucination Detected. Recalibrating...");
        }
    } catch (error) {
        console.error(`Failed to generate image for item ${item.id}:`, error);
        setToastMessage("AI Image generation failed. Please try again.");
    } finally {
        setGeneratingImageId(null);
    }
  }, [generatingImageId, playSound]);


  const savedItemsList = useMemo(() => 
    savedItems.map(id => PORTFOLIO_DATA.find(item => item.id === id)).filter(Boolean) as PortfolioItem[],
    [savedItems]
  );
  
  const renderPage = () => {
    const commonProps = {
        onCardClick: handleCardClick,
        savedItems: savedItems,
        onToggleSave: handleToggleSave,
        isDevMode: isDevMode,
        curatedPathIds: curatedPathIds,
        isModalOpen: !!selectedItem,
        generatedImages: generatedImages,
        onGenerateImage: handleGenerateImage,
        generatingImageId: generatingImageId,
    };
    const currentThemeName = THEMES[currentThemeIndex];

    switch (route) {
      case '#/mylist':
        return <MyListPage items={savedItemsList} {...commonProps} />;
      case '#/experience':
        return <CategoryPage category="Experience" {...commonProps} currentTheme={currentThemeName} />;
      case '#/projects':
        return <CategoryPage category="Project" {...commonProps} currentTheme={currentThemeName} />;
      case '#/skills':
        return <CategoryPage category="Skill" {...commonProps} currentTheme={currentThemeName} />;
      case '#/hire-me':
        return <HireMePage currentTheme={currentThemeName} />;
      case '#/resume':
        return <ResumePage onNavigate={handleNavigate} />;
      case '#/':
      default:
        return (
          <HomePage
            curatedPath={curatedPath}
            curatedItems={curatedItems}
            savedItemsList={savedItemsList}
            persona={selectedProfile?.name || 'Guest'}
            onOpenChartModal={() => setIsChartModalOpen(true)}
            onNavigate={handleNavigate}
            currentTheme={currentThemeName}
            {...commonProps}
          />
        );
    }
  };


  if (appState === 'welcome') return <WelcomeScreen onEnter={() => setAppState('profileSelection')} />;
  if (appState === 'profileSelection') return <ProfileSelection onProfileSelect={handleProfileSelect} />;
  if (appState === 'loading') return <LoadingScreen onFinish={() => setAppState('portfolio')} profile={selectedProfile!} />;

  if (route === '#/resume') {
    return <ResumePage onNavigate={handleNavigate} />;
  }
  
  return (
    <div className="bg-[var(--bg-main)] text-[var(--text-primary)] min-h-screen">
      <Header 
        mainProfile={PROFILE_DATA} 
        currentProfile={selectedProfile}
        allProfiles={ALL_PROFILES}
        onProfileChange={handleProfileSelect}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        isDevMode={isDevMode}
        onToggleDevMode={toggleDevMode}
        onOpenDesignModal={() => setIsDesignModalOpen(true)}
        currentRoute={route}
        onNavigate={handleNavigate}
        savedItemCount={savedItems.length}
        onSignOut={handleSignOut}
        setToastMessage={setToastMessage}
      />
      
      <main className="relative z-10 overflow-hidden">
        {renderPage()}
      </main>

      {selectedItem && (
        <Modal 
          item={selectedItem} 
          onClose={handleCloseModal} 
          persona={selectedProfile?.name || 'Guest'} 
          animationOrigin={modalAnimationOrigin}
          allItems={PORTFOLIO_DATA}
          onCardClick={handleCardClick}
          generatedImages={generatedImages}
          onGenerateImage={handleGenerateImage}
          isGeneratingImage={generatingImageId === selectedItem.id}
        />
      )}
      <Footer onLongPress={cycleTheme} />

      <VoiceAssistantWidget />

      <button
        onClick={() => setIsChatbotOpen(true)}
        className="fixed bottom-6 left-6 bg-slate-800 hover:bg-red-700 text-white rounded-full p-4 shadow-lg transform transition-all hover:scale-110 z-40"
        aria-label="Open AI Chat Assistant"
      >
        <ChatIcon className="w-8 h-8" />
      </button>

      {isChatbotOpen && <Chatbot onClose={() => setIsChatbotOpen(false)} />}


      {/* Easter Egg Modals */}
      <TerminalModal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
      <DesignModal isOpen={isDesignModalOpen} onClose={() => setIsDesignModalOpen(false)} />
      <ChartModal isOpen={isChartModalOpen} onClose={() => setIsChartModalOpen(false)} />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
};


const App: React.FC = () => (
  <AudioProvider>
    <AppContent />
  </AudioProvider>
);

export default App;