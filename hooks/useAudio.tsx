import React, { createContext, useContext, useState, useCallback, ReactNode, useRef, useEffect } from 'react';

type AudioOptions = {
  type?: 'primary' | 'secondary';
};

type AudioContextType = {
  isMuted: boolean;
  setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
  playSound: (soundId: string, options?: AudioOptions) => void;
};

const AudioContext = createContext<AudioContextType | undefined>(undefined);

// --- Sound Synthesis Functions ---

const getAudioContext = (audioContextRef: React.MutableRefObject<AudioContext | null>): AudioContext | null => {
    if (!audioContextRef.current && typeof window !== 'undefined') {
        try {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.", e);
            return null;
        }
    }
    return audioContextRef.current;
};


export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioElementsRef = useRef<Record<string, HTMLAudioElement>>({});

  // Preload audio files on mount
  useEffect(() => {
    const soundsToLoad = {
        'tudum-sound': 'https://github.com/grim10/Free-Ed/raw/b31f425c2346a9fb1ae37752fd1be92857bc4ee8/netflix-tudum-sfx-n-c.mp3',
        'click-sound': 'https://github.com/grim10/Free-Ed/raw/refs/heads/main/minion-rush-click-sound.mp3',
        'hover-sound': 'https://github.com/grim10/Free-Ed/raw/refs/heads/main/ui-pop-sound-316482.mp3',
        'resume-download-sound': 'https://github.com/grim10/Free-Ed/raw/refs/heads/main/totally-not-a-suspicious-button.mp3',
        'explore-sound': 'https://github.com/grim10/Free-Ed/raw/refs/heads/main/heknew.mp3',
    };

    Object.entries(soundsToLoad).forEach(([key, url]) => {
        const audio = new Audio(url);
        audio.preload = 'auto';
        audioElementsRef.current[key] = audio;
    });
  }, []);

  // Unlock audio context on the first user gesture to comply with browser autoplay policies.
  useEffect(() => {
    // If audio is already unlocked, we don't need listeners.
    if (isUnlocked) {
      return;
    }

    const unlockAudio = () => {
      const ac = getAudioContext(audioContextRef);
      if (ac && ac.state === 'suspended') {
        ac.resume();
      }
      // This state change will cause this effect to re-run,
      // and the `if (isUnlocked)` check above will make it return,
      // effectively making this a one-time operation.
      setIsUnlocked(true);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);

    // This cleanup function will run when the component unmounts
    // or when isUnlocked changes to true, removing the listeners.
    return () => {
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };
  }, [isUnlocked]);

  const playSound = useCallback((soundId: string, options?: AudioOptions) => {
    if (isMuted || !isUnlocked) return;
    
    // Handle pre-loaded audio files
    if (audioElementsRef.current[soundId]) {
      const audio = audioElementsRef.current[soundId];
      audio.currentTime = 0;
      audio.play().catch(e => {
        // This might still happen in edge cases, but the unlock mechanism should prevent most errors.
        console.warn(`Audio playback warning for ${soundId}:`, e);
      });
      return;
    }

    // Handle synthesized sounds (if any were to be added back)
    const ac = getAudioContext(audioContextRef);
    if (!ac) return;

  }, [isMuted, isUnlocked]);

  const value = { isMuted, setIsMuted, playSound };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};