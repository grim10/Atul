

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
import VoiceAssistant from './components/VoiceAssistant';
import GuidedTourChoice from './components/GuidedTourChoice';
import { PortfolioAPI } from './services/portfolioService';
import NarrationPlayer from './components/NarrationPlayer';
import DirectorsCutSession from './components/DirectorsCutSession';
import { getCustomProfiles, saveCustomProfiles } from './services/storageService';
import { logEvent, setAnalyticsProfile } from './services/analyticsService';


import { AudioProvider, useAudio } from './hooks/useAudio';
import { generateImageForItem, narrateImage, getDirectorsCutSummary } from './services/geminiService';
import { useKonamiCode } from './hooks/useKonamiCode';

// Easter Egg Components
import TerminalModal from './components/easter-eggs/TerminalModal';
import DesignModal from './components/easter-eggs/DesignModal';
import ChartModal from './components/easter-eggs/ChartModal';
import Toast from './components/easter-eggs/Toast';

import { PORTFOLIO_DATA, CURATED_PATHS, PROFILE_DATA, PROFILES, GUEST_PROFILE, ACHIEVEMENTS, GUIDED_TOUR_DATA } from './constants';
import { PortfolioItem, CuratedPath, Profile, UserProgress, TourStep, TourPath, TourPersona, TourChoice, InterviewQuestion } from './types';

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
  
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Gamification & Personalization State
  const [userProgress, setUserProgress] = useState<UserProgress>({
    savedItemsCount: 0,
    imageGenerations: 0,
    sectionsVisited: new Set(),
    easterEggsFound: 0,
  });
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [viewedItems, setViewedItems] = useState<Set<number>>(new Set());
  
  // Cache for recommendations to prevent re-fetching
  const recsCache = useRef(new Map<number, { item: PortfolioItem; reason: string }[]>());


  // Search State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<PortfolioItem[]>([]);

  
  // Narration State
  const [narrationState, setNarrationState] = useState<{
    itemId: number | null;
    isLoading: boolean;
    text: string | null;
    error: string | null;
  }>({ itemId: null, isLoading: false, text: null, error: null });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Guided Tour State
  const [isTourActive, setIsTourActive] = useState(false);
  const [currentTourStep, setCurrentTourStep] = useState<TourStep | null>(null);
  const [tourPersona, setTourPersona] = useState<Set<TourPersona>>(new Set());
  const [focusedItemId, setFocusedItemId] = useState<number | null>(null);
  const lastViewedItemId = useRef<number | null>(null);

  // Director's Cut Live Interview State
  const [directorsCutQuestion, setDirectorsCutQuestion] = useState<InterviewQuestion | null>(null);

  // Profile Management State
  const [allProfiles, setAllProfiles] = useState<Profile[]>([]);

  // Routing State
  const [route, setRoute] = useState(window.location.hash || '#/');
  const previousRoute = useRef(route);
  
  // Analytics State Refs
  const sessionStartRef = useRef<number | null>(null);
  const scrollDepthRef = useRef<{ loggedThresholds: Set<number> }>({ loggedThresholds: new Set() });

  useEffect(() => {
    // Load profiles from local storage on initial mount
    const customProfiles = getCustomProfiles();
    setAllProfiles([...PROFILES, ...customProfiles, GUEST_PROFILE]);
  }, []);

  const getPageInfoFromRoute = (routeStr: string): { pageName: string, itemTitle?: string } => {
    const itemMatch = routeStr.match(/#\/item\/(\d+)/);

    const pathMap: Record<string, string> = {
        '#/': 'Home',
        '#/experience': 'Experience Category',
        '#/projects': 'Projects Category',
        '#/skills': 'Skills Category',
        '#/mylist': 'My List',
        '#/hire-me': 'Hire Me',
        '#/resume': 'Resume',
    };

    if (itemMatch) {
        const itemId = parseInt(itemMatch[1], 10);
        const item = PORTFOLIO_DATA.find(i => i.id === itemId);
        if (item) {
            return { pageName: `Modal: ${item.title}`, itemTitle: item.title };
        } else {
            return { pageName: `Modal: Item ${itemId}` };
        }
    } else {
        const pageName = pathMap[routeStr] || `Unknown Page (${routeStr})`;
        return { pageName };
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      scrollDepthRef.current.loggedThresholds.clear();
      const newRoute = window.location.hash || '#/';
      const itemMatch = newRoute.match(/#\/item\/(\d+)/);
      const { pageName, itemTitle } = getPageInfoFromRoute(newRoute);

      logEvent('PAGE_VIEW', { path: newRoute, pageName, ...(itemTitle && { itemTitle }) });

      if (itemMatch) {
          const itemId = parseInt(itemMatch[1], 10);
          const item = PORTFOLIO_DATA.find(i => i.id === itemId);
          if (item && (!selectedItem || selectedItem.id !== item.id)) {
              setSelectedItem(item);
          }
      } else if (selectedItem) {
          setSelectedItem(null);
      }
      
      if (!itemMatch) {
        setRoute(newRoute);
        setUserProgress(p => ({ ...p, sectionsVisited: new Set(p.sectionsVisited).add(newRoute) }));
      }
    };
    
    // Initial load check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    // Initial visit track
    setUserProgress(p => ({ ...p, sectionsVisited: new Set(p.sectionsVisited).add(route) }));
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [selectedItem]); // Rerun if selectedItem changes to correctly handle modal closing
  
  // --- Analytics Effects for Session Duration & Scroll Depth ---
  useEffect(() => {
    const handleUnload = () => {
        if (sessionStartRef.current) {
            const durationMs = Date.now() - sessionStartRef.current;
            logEvent('SESSION_DURATION', { durationMs, reason: 'unload' });
        }
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollableHeight <= 0) return;

        const currentDepth = (window.scrollY / scrollableHeight) * 100;
        
        const thresholds = [25, 50, 75, 90];
        thresholds.forEach(threshold => {
            if (currentDepth >= threshold && !scrollDepthRef.current.loggedThresholds.has(threshold)) {
                scrollDepthRef.current.loggedThresholds.add(threshold);
                const currentRoute = window.location.hash || '#/';
                const { pageName } = getPageInfoFromRoute(currentRoute);

                logEvent('SCROLL_DEPTH', {
                    depth: threshold,
                    path: currentRoute,
                    pageName,
                });
            }
        });
    };

    let throttleTimeout: number | null = null;
    const throttledHandler = () => {
        if (throttleTimeout === null) {
            throttleTimeout = window.setTimeout(() => {
                handleScroll();
                throttleTimeout = null;
            }, 500);
        }
    };

    window.addEventListener('scroll', throttledHandler, { passive: true });
    return () => {
        window.removeEventListener('scroll', throttledHandler);
        if (throttleTimeout) clearTimeout(throttleTimeout);
    };
  }, []);


  // --- Gamification Logic ---
  const checkAchievements = useCallback(() => {
    for (const achievement of ACHIEVEMENTS) {
        if (!unlockedAchievements.includes(achievement.id) && achievement.criteria(userProgress)) {
            setToastMessage(`🏆 Achievement Unlocked: ${achievement.name}`);
            setUnlockedAchievements(prev => [...prev, achievement.id]);
        }
    }
  }, [userProgress, unlockedAchievements]);

  useEffect(() => {
      checkAchievements();
  }, [userProgress, checkAchievements]);

  const trackEasterEgg = useCallback(() => {
      setUserProgress(p => ({ ...p, easterEggsFound: p.easterEggsFound + 1 }));
  }, []);

  // --- Narration Logic ---
  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  const cancelNarration = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setNarrationState({ itemId: null, isLoading: false, text: null, error: null });
  }, []);

  const handleRequestNarration = useCallback(async (item: PortfolioItem) => {
    if (narrationState.itemId || isSpeaking) {
        cancelNarration();
    }
    logEvent('START_NARRATION', { itemId: item.id, itemTitle: item.title });
    const itemWithLatestImage = { ...item, imageUrl: generatedImages[item.id] || item.imageUrl };

    setNarrationState({ itemId: item.id, isLoading: true, text: null, error: null });

    try {
        const narrationText = await narrateImage(itemWithLatestImage);
        setNarrationState(prev => ({ ...prev, isLoading: false, text: narrationText }));

        const utterance = new SpeechSynthesisUtterance(narrationText);
        utteranceRef.current = utterance;
        
        const jarvisVoice = voices.find(v => v.name.includes("Google UK English Male") || v.name.includes("Daniel") || v.name.includes("Rishi"));
        if (jarvisVoice) {
            utterance.voice = jarvisVoice;
        }
        utterance.pitch = 0.9;
        utterance.rate = 1.1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
            setIsSpeaking(false);
            setTimeout(() => {
                if (narrationState.itemId === item.id && !window.speechSynthesis.speaking) {
                    cancelNarration();
                }
            }, 2000);
        };
        utterance.onerror = () => {
            setIsSpeaking(false);
            setNarrationState(prev => ({ ...prev, error: "Text-to-speech engine failed." }));
        };
        window.speechSynthesis.speak(utterance);
    } catch (error: any) {
        setNarrationState(prev => ({ ...prev, isLoading: false, error: error.message || 'An unknown error occurred.' }));
    }
  }, [narrationState.itemId, isSpeaking, cancelNarration, voices, generatedImages]);


  const handleNavigate = useCallback((path: string) => {
    previousRoute.current = window.location.hash || '#/';
    window.location.hash = path;
  }, []);

  const triggerKonami = () => {
    setIsTerminalOpen(true);
    setIsDevMode(true);
    setToastMessage("Hacker Mode: 'Behind the Scenes' Enabled");
    trackEasterEgg();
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

  // Effect for handling search filtering
  useEffect(() => {
    if (searchQuery.trim() === '') {
        setSearchResults([]);
        return;
    }

    const lowercasedQuery = searchQuery.toLowerCase();
    const results = PORTFOLIO_DATA.filter(item =>
        item.title.toLowerCase().includes(lowercasedQuery) ||
        item.subtitle?.toLowerCase().includes(lowercasedQuery) ||
        item.tags.some(tag => tag.toLowerCase().includes(lowercasedQuery)) ||
        item.description.toLowerCase().includes(lowercasedQuery)
    );
    setSearchResults(results);
  }, [searchQuery]);


  const curatedItems = useMemo(() => {
    if (!curatedPath) return [];
    return curatedPath.ids.map(id => PORTFOLIO_DATA.find(item => item.id === id)).filter(Boolean) as PortfolioItem[];
  }, [curatedPath]);
  
  const curatedPathIds = useMemo(() => curatedPath?.ids || [], [curatedPath]);
  
  const generateDynamicPath = (interests: string[]): CuratedPath => {
    const interestToTagMap: Record<string, string[]> = {
        'AI & Machine Learning': ['GenAI', 'AI/ML'],
        'Product Strategy': ['Product', 'Content Strategy', 'Product Strategy'],
        'SEO & Growth': ['SEO', 'Analytics', 'YoY Growth'],
        'Team Leadership': ['Leadership', 'Management'],
        'UI/UX Design': ['UI/UX'],
    };

    const targetTags = new Set(interests.flatMap(interest => interestToTagMap[interest] || []));

    const scoredItems = PORTFOLIO_DATA.map(item => {
        let score = 0;
        item.tags.forEach(tag => {
            if (targetTags.has(tag)) {
                score++;
            }
        });
        if (item.category === 'Project' || item.category === 'Experience') {
            score *= 1.5;
        }
        return { item, score };
    });

    const sortedItems = scoredItems.filter(i => i.score > 0).sort((a, b) => b.score - a.score);
    const top5Ids = sortedItems.slice(0, 5).map(i => i.item.id);

    if (top5Ids.length < 5) {
        const defaultIds = [1, 26, 2, 9, 13];
        for (const id of defaultIds) {
            if (top5Ids.length >= 5) break;
            if (!top5Ids.includes(id)) {
                top5Ids.push(id);
            }
        }
    }

    return { title: `Curated For You`, ids: top5Ids };
  };

  const handleSignOut = useCallback(() => {
    if (sessionStartRef.current) {
        const durationMs = Date.now() - sessionStartRef.current;
        logEvent('SESSION_DURATION', { durationMs, reason: 'sign_out' });
        sessionStartRef.current = null;
    }
    playSound('click-sound');
    logEvent('SESSION_END');
    setAnalyticsProfile(null);
    setSelectedProfile(null);
    setCuratedPath(null);
    setSavedItems([]);
    setGeneratedImages({});
    setGeneratingImageId(null);
    setIsDevMode(false);
    setToastMessage('');
    setAppState('welcome');
    handleNavigate('#/');
  }, [playSound, handleNavigate]);

  const handleProfileSelect = (profile: Profile) => {
    playSound('click-sound');
    setAnalyticsProfile(profile);
    logEvent('SESSION_START', { profileName: profile.name });
    sessionStartRef.current = Date.now();
    setSelectedProfile(profile);
    
    let path: CuratedPath;

    if (profile.isCustom && profile.interests) {
        path = generateDynamicPath(profile.interests);
        
        // Save new custom profiles to local storage
        const customProfiles = getCustomProfiles();
        if (!customProfiles.some(p => p.name.toLowerCase() === profile.name.toLowerCase())) {
            const newCustomProfiles = [...customProfiles, profile];
            saveCustomProfiles(newCustomProfiles);
            setAllProfiles([...PROFILES, ...newCustomProfiles, GUEST_PROFILE]);
        }
    } else {
        path = CURATED_PATHS[profile.name] || CURATED_PATHS['Guest'];
    }

    setCuratedPath(path);
    if (appState === 'profileSelection' || appState === 'welcome') {
      setAppState('loading');
    }
    handleNavigate('#/');
  };

  const handleCardClick = useCallback((item: PortfolioItem, cardElement: HTMLElement | null, options: { playSound?: boolean } = { playSound: true }) => {
    if (options.playSound) {
      playSound('click-sound');
    }
    logEvent('VIEW_ITEM', { itemId: item.id, itemTitle: item.title });
    if (cardElement) {
        setModalAnimationOrigin(cardElement.getBoundingClientRect());
    } else {
        setModalAnimationOrigin(null); // Reset for modal-to-modal navigation
    }
    //SelectedItem is now set by the hash change effect
    handleNavigate(`#/item/${item.id}`);
    lastViewedItemId.current = item.id; // Track for tour
    setViewedItems(prev => new Set(prev).add(item.id)); // Track for debriefing
  }, [playSound, handleNavigate]);

  const handleSearchResultClick = useCallback((item: PortfolioItem) => {
    handleCardClick(item, null);
    setSearchQuery('');
    setIsSearchOpen(false);
  }, [handleCardClick]);

  const openModalByItem = useCallback((item: PortfolioItem) => {
    handleCardClick(item, null, { playSound: false });
  }, [handleCardClick]);

  const handleAddItemToList = useCallback((itemId: number) => {
    playSound('click-sound');
    const item = PORTFOLIO_DATA.find(i => i.id === itemId);
    if (item) logEvent('ADD_TO_LIST', { itemId: item.id, itemTitle: item.title });
    setSavedItems(prev => {
        if (prev.includes(itemId)) return prev;
        setUserProgress(p => ({ ...p, savedItemsCount: p.savedItemsCount + 1 }));
        return [...prev, itemId];
    });
  }, [playSound]);

  const handleRemoveItemFromList = useCallback((itemId: number) => {
    playSound('click-sound');
    const item = PORTFOLIO_DATA.find(i => i.id === itemId);
    if (item) logEvent('REMOVE_FROM_LIST', { itemId: item.id, itemTitle: item.title });
    setSavedItems(prev => prev.filter(id => id !== itemId));
  }, [playSound]);

  useEffect(() => {
    if (!portfolioApiRef.current) {
        portfolioApiRef.current = new PortfolioAPI(
            openModalByItem, 
            handleNavigate, 
            setToastMessage,
            handleAddItemToList,
            handleRemoveItemFromList
        );
        (window as any).portfolioAPI = portfolioApiRef.current;
    }
  }, [openModalByItem, handleNavigate, setToastMessage, handleAddItemToList, handleRemoveItemFromList]);


  const handleToggleSave = (itemId: number) => {
    const isSaved = savedItems.includes(itemId);
    if (isSaved) {
        handleRemoveItemFromList(itemId);
    } else {
        handleAddItemToList(itemId);
    }
  };
  
  const toggleDevMode = useCallback(() => setIsDevMode(prev => !prev), []);
  
  const handleGenerateImage = useCallback(async (item: PortfolioItem) => {
    playSound('click-sound');
    if (generatingImageId === item.id) return;
    logEvent('GENERATE_IMAGE', { itemId: item.id, itemTitle: item.title });
    setGeneratingImageId(item.id);
    setUserProgress(p => ({ ...p, imageGenerations: p.imageGenerations + 1 }));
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
  
  const viewedItemsList = useMemo(() =>
    Array.from(viewedItems).map(id => PORTFOLIO_DATA.find(item => item.id === id)).filter(Boolean) as PortfolioItem[],
    [viewedItems]
  );

  // --- GUIDED TOUR LOGIC ---
  const startTour = useCallback(() => {
    logEvent('START_GUIDED_TOUR');
    setTourPersona(new Set());
    setIsTourActive(true);
    setCurrentTourStep(GUIDED_TOUR_DATA['start'].default);
  }, []);

  const handleTourChoice = useCallback(async (choice: TourChoice) => {
    setCurrentTourStep(null);

    if (choice.personaTag) {
        setTourPersona(prev => new Set(prev).add(choice.personaTag!));
    }

    if (choice.targetId === 'end') {
        setIsTourActive(false);
        setToastMessage("You've completed the guided tour!");
        return;
    }

    const targetItem = PORTFOLIO_DATA.find(item => item.id === choice.targetId);
    if (!targetItem) return;

    // AI Director's Cut Summary
    try {
        const summary = await getDirectorsCutSummary(targetItem, choice.personaTag);
        setToastMessage(`🎬 Director's Cut: ${summary}`);
    } catch (e) {
        console.error("Failed to get Director's Cut summary", e);
    }

    const carouselSelector = `[data-carousel-category="${targetItem.category}"]`;
    const carouselElement = document.querySelector(carouselSelector);
    
    if (carouselElement) {
        carouselElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            setFocusedItemId(choice.targetId as number);
            setTimeout(() => setFocusedItemId(null), 2500);
        }, 700);
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalAnimationOrigin(null);
    handleNavigate(previousRoute.current || '#/');
  
    const lastId = lastViewedItemId.current;
    if (isTourActive && typeof lastId === 'number' && GUIDED_TOUR_DATA[lastId]) {
      const tourPath = GUIDED_TOUR_DATA[lastId] as TourPath;
      
      const personaKeys = Array.from(tourPersona).sort();
      let nextStep: TourStep | undefined;
  
      // "Butterfly Effect": Check for composite persona keys first
      if (personaKeys.length > 1) {
          const compositeKey = personaKeys.join('-');
          const step = (tourPath as Record<string, TourStep | undefined>)[compositeKey];
          if (step) {
              nextStep = step;
          }
      }
      
      // Fallback to the most recent persona
      if (!nextStep && personaKeys.length > 0) {
          const lastPersonaTag = personaKeys[personaKeys.length - 1];
          // FIX: Add a type guard for `lastPersonaTag` to resolve a TypeScript error where it was being inferred as 'unknown'. This ensures it's treated as a string for indexing.
          if (typeof lastPersonaTag === 'string' && tourPath[lastPersonaTag]) {
            nextStep = tourPath[lastPersonaTag];
          }
      }
      
      // Fallback to default
      if (!nextStep) {
        nextStep = tourPath.default;
      }
      
      setCurrentTourStep(nextStep);
    } else if (isTourActive) {
      setIsTourActive(false);
      setToastMessage("You've completed this path of the guided tour!");
    }
    lastViewedItemId.current = null;
  }, [isTourActive, tourPersona, handleNavigate]);

  // --- Global Keyboard Shortcuts ---
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if (event.key === 'Escape') {
          if (directorsCutQuestion) setDirectorsCutQuestion(null);
          else if (selectedItem) handleCloseModal();
          else if (isTourActive) { setIsTourActive(false); setCurrentTourStep(null); }
          else if (isSearchOpen) { setIsSearchOpen(false); setSearchQuery(''); }
          else if (isAssistantOpen) setIsAssistantOpen(false);
          else if (narrationState.itemId) cancelNarration();
          else if (isTerminalOpen) setIsTerminalOpen(false);
          else if (isDesignModalOpen) setIsDesignModalOpen(false);
          else if (isChartModalOpen) setIsChartModalOpen(false);
          return;
      }
      
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) && !isTyping) {
        event.preventDefault();
        const carousels = document.querySelectorAll<HTMLElement>('.portfolio-carousel');
        if (carousels.length === 0) return;

        let activeCarousel: HTMLElement | null = null;
        let minDistance = Infinity;
        const viewportCenterY = window.innerHeight / 2;

        carousels.forEach(carousel => {
            const rect = carousel.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
                const carouselCenterY = rect.top + rect.height / 2;
                const distance = Math.abs(viewportCenterY - carouselCenterY);
                if (distance < minDistance) {
                    minDistance = distance;
                    activeCarousel = carousel;
                }
            }
        });
        
        if (activeCarousel) {
            const scrollable = activeCarousel.querySelector<HTMLElement>('.carousel-scrollbar');
            if (scrollable) {
                const scrollAmount = scrollable.clientWidth * 0.8;
                switch (event.key) {
                    case 'ArrowLeft':
                        scrollable.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                        break;
                    case 'ArrowRight':
                        scrollable.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                        break;
                    case 'Home':
                        scrollable.scrollTo({ left: 0, behavior: 'smooth' });
                        break;
                    case 'End':
                        scrollable.scrollTo({ left: scrollable.scrollWidth, behavior: 'smooth' });
                        break;
                }
            }
        }
        return;
      }

      if (isTyping) return;

      const isModifierPressed = event.metaKey || event.ctrlKey;

      if (!isModifierPressed && ['1', '2', '3', '4', '5', '6'].includes(event.key)) {
        event.preventDefault();
        const navMap: Record<string, string> = {
            '1': '#/', '2': '#/experience', '3': '#/projects',
            '4': '#/skills', '5': '#/mylist', '6': '#/hire-me',
        };
        const path = navMap[event.key as keyof typeof navMap];
        if (path) {
            if (path === '#/mylist' && savedItems.length === 0) {
                setToastMessage("Your list is empty. Add items to use this shortcut.");
            } else { handleNavigate(path); }
        }
        return;
      }

      if (isModifierPressed && event.key.toLowerCase() === 'k') {
          event.preventDefault(); setIsSearchOpen(true);
      } else if (isModifierPressed && event.key.toLowerCase() === 'j') {
          event.preventDefault(); setIsAssistantOpen(true);
      } else if (!isModifierPressed && event.key.toLowerCase() === 't') {
          event.preventDefault(); cycleTheme();
      } else if (!isModifierPressed && event.key.toLowerCase() === 'd') {
          event.preventDefault();
          toggleDevMode();
          setToastMessage(`Behind the Scenes: ${!isDevMode ? 'Enabled' : 'Disabled'}`);
      }
  }, [
      directorsCutQuestion, selectedItem, isSearchOpen, isAssistantOpen, isTerminalOpen, isTourActive,
      isDesignModalOpen, isChartModalOpen, cycleTheme, toggleDevMode, isDevMode,
      handleNavigate, savedItems, setToastMessage, handleCloseModal, setSearchQuery,
      narrationState, cancelNarration
  ]);

  useEffect(() => {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleDirectorsCutSelect = (question: InterviewQuestion) => {
    logEvent('DIRECTORS_CUT_INTERVIEW', { question: question.question, tags: question.tags });
    setDirectorsCutQuestion(question);
  };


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
        onNarrate: handleRequestNarration,
        narratingItemId: narrationState.itemId,
        isNarratingLoading: narrationState.isLoading,
        focusedItemId: focusedItemId,
        onItemSelect: openModalByItem,
    };
    const currentThemeName = THEMES[currentThemeIndex];

    switch (route) {
      case '#/mylist':
        return <MyListPage items={savedItemsList} {...commonProps} />;
      case '#/experience':
        return <CategoryPage category="Experience" {...commonProps} currentTheme={currentThemeName} onNavigate={handleNavigate} />;
      case '#/projects':
        return <CategoryPage category="Project" {...commonProps} currentTheme={currentThemeName} onNavigate={handleNavigate} />;
      case '#/skills':
        return <CategoryPage category="Skill" {...commonProps} currentTheme={currentThemeName} onNavigate={handleNavigate} />;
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
            onOpenChartModal={() => { setIsChartModalOpen(true); trackEasterEgg(); }}
            onNavigate={handleNavigate}
            currentTheme={currentThemeName}
            onStartTour={startTour}
            viewedItems={viewedItemsList}
            onQuestionSelect={handleDirectorsCutSelect}
            {...commonProps}
          />
        );
    }
  };


  if (appState === 'welcome') return <WelcomeScreen onEnter={() => setAppState('profileSelection')} />;
  if (appState === 'profileSelection') return <ProfileSelection onProfileSelect={handleProfileSelect} allProfiles={allProfiles} />;
  if (appState === 'loading') return <LoadingScreen onFinish={() => setAppState('portfolio')} profile={selectedProfile!} />;

  if (route === '#/resume') {
    return <ResumePage onNavigate={handleNavigate} />;
  }
  
  const currentThemeName = THEMES[currentThemeIndex];
  
  return (
    <div className="bg-[var(--bg-main)] text-[var(--text-primary)] min-h-screen">
      <Header 
        mainProfile={PROFILE_DATA} 
        currentProfile={selectedProfile}
        allProfiles={allProfiles}
        onProfileChange={handleProfileSelect}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        currentRoute={route}
        onNavigate={handleNavigate}
        savedItemCount={savedItems.length}
        onSignOut={handleSignOut}
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSearchResultClick={handleSearchResultClick}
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
          onNarrate={handleRequestNarration}
          narratingItemId={narrationState.itemId}
          isNarratingLoading={narrationState.isLoading}
          recsCache={recsCache}
        />
      )}
      <Footer onLongPress={cycleTheme} />

      {isTourActive && currentTourStep && (
          <GuidedTourChoice step={currentTourStep} onChoice={handleTourChoice} />
      )}
      
      {directorsCutQuestion && (
        <DirectorsCutSession
            question={directorsCutQuestion}
            onClose={() => setDirectorsCutQuestion(null)}
            theme={currentThemeName}
        />
      )}

      <VoiceAssistantWidget onOpen={() => setIsAssistantOpen(true)} />
      {isAssistantOpen && <VoiceAssistant onClose={() => setIsAssistantOpen(false)} theme={currentThemeName} />}
      
      {narrationState.itemId && (
          <NarrationPlayer
              itemId={narrationState.itemId}
              isLoading={narrationState.isLoading}
              text={narrationState.text}
              error={narrationState.error}
              isSpeaking={isSpeaking}
              onCancel={cancelNarration}
          />
      )}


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
