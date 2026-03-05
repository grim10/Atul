import React, { useEffect } from 'react';
import { useAudio } from '../hooks/useAudio';
import { Profile } from '../types';

interface LoadingScreenProps {
  onFinish: () => void;
  profile: Profile;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  const { playSound } = useAudio();

  useEffect(() => {
    // Play the intro sound at the beginning of the animation
    playSound('tudum-sound');
    
    // The CSS animation for '.netflix-n' is 2.5s.
    // We trigger the transition to the next screen right after.
    const transitionTimer = setTimeout(() => {
      onFinish();
    }, 2800); // A little extra time for the animation to fully fade out

    return () => {
      clearTimeout(transitionTimer);
    };
  }, [onFinish, playSound]);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden"
    >
      {/* The only element is the animated logo. The animation is defined in index.html CSS */}
      <div className="netflix-n z-10"></div>
    </div>
  );
};

export default LoadingScreen;