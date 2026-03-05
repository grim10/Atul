import React, { useState, useEffect } from 'react';
import CloseIcon from '../icons/CloseIcon';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const textToType = `Authenticating...
Access Granted. Root privileges obtained.
> Running diagnostics...
> Portfolio Stack: React, TailwindCSS, Gemini API
> Fun fact: This portfolio is fully interactive. The AI assistant and even some of the images are powered by Google's Gemini models. Feel free to explore.
> Closing connection...
`;

const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTypedText('');
      let i = 0;
      const interval = setInterval(() => {
        setTypedText(prev => prev + textToType.charAt(i));
        i++;
        if (i > textToType.length) {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="terminal-title"
    >
      <div
        className="bg-[#0c0c0c] w-full max-w-2xl h-[50vh] rounded-lg shadow-2xl border border-[var(--accent-primary)]/30 flex flex-col font-fira"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)]/50 rounded-t-lg">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <h2 id="terminal-title" className="text-sm text-[var(--text-muted)]">/bin/bash</h2>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
            <CloseIcon />
          </button>
        </header>
        <div className="p-4 text-[var(--accent-primary)] text-sm overflow-y-auto flex-1">
          <p className="whitespace-pre-wrap">{typedText}<span className="inline-block w-2 h-4 bg-[var(--accent-primary)] animate-pulse ml-1"></span></p>
        </div>
      </div>
    </div>
  );
};

export default TerminalModal;