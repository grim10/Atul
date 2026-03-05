import { useState, useEffect, useCallback } from 'react';

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export const useKonamiCode = (callback: () => void) => {
  const [keys, setKeys] = useState<string[]>([]);

  const keydownHandler = useCallback((e: KeyboardEvent) => {
    // Ignore key presses if an input field is focused
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
    }
    
    const key = e.key.toLowerCase();
    
    // Check if the pressed key is part of the code to avoid storing unnecessary keys
    const isRelevantKey = konamiCode.includes(key);
    if (!isRelevantKey) {
        setKeys([]); // Reset if a wrong key is pressed
        return;
    }

    setKeys(currentKeys => {
      const newKeys = [...currentKeys, key];
      const relevantKeys = newKeys.slice(-konamiCode.length);
      
      if (JSON.stringify(relevantKeys) === JSON.stringify(konamiCode)) {
        callback();
        return []; // Reset after successful code
      }
      return relevantKeys;
    });
  }, [callback]);

  useEffect(() => {
    window.addEventListener('keydown', keydownHandler);
    return () => {
      window.removeEventListener('keydown', keydownHandler);
    };
  }, [keydownHandler]);
};
