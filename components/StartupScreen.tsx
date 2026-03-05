
import React, { useEffect } from 'react';

interface StartupScreenProps {
  onFinish: () => void;
}

const StartupScreen: React.FC<StartupScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // Duration of the animation

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="netflix-n"></div>
    </div>
  );
};

export default StartupScreen;