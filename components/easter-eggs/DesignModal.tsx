import React from 'react';
import CloseIcon from '../icons/CloseIcon';

interface DesignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const wireframeUrl = 'https://i.imgur.com/3EMB2D5.png';
const finalImageUrl = 'https://i.imgur.com/g8o202j.png';

const annotations = [
    { text: "Netflix-style carousel chosen for familiarity and high content discoverability.", position: "top-[15%] left-[48%]" },
    { text: "AI-powered 'Match Score' personalizes the experience and increases user engagement.", position: "top-[40%] left-[5%]" },
    { text: "Interactive modals with AI summaries provide deep-dives without navigating away.", position: "bottom-[10%] right-[5%]" },
];

const DesignModal: React.FC<DesignModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-title"
    >
      <div
        className="bg-[var(--bg-secondary)] w-full max-w-6xl h-[80vh] rounded-lg shadow-2xl border border-slate-700 flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
            <h2 id="design-title" className="text-xl font-bold text-[var(--text-primary)]">Product Design: From Wireframe to Final</h2>
            <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <CloseIcon />
            </button>
        </header>
        <div className="p-4 md:p-8 overflow-auto flex-1 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-center mb-4 text-[var(--text-secondary)]">Concept & Wireframe</h3>
                <div className="bg-gray-300/20 rounded-lg p-2 flex-1">
                    <img src={wireframeUrl} alt="Portfolio wireframe" className="w-full h-full object-contain rounded"/>
                </div>
            </div>
            <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-center mb-4 text-[var(--text-secondary)]">Final Design</h3>
                <div className="bg-gray-300/20 rounded-lg p-2 flex-1">
                    <img src={finalImageUrl} alt="Portfolio final design" className="w-full h-full object-contain rounded"/>
                </div>
            </div>
          </div>
          {annotations.map((note, index) => (
             <div key={index} className={`absolute ${note.position} w-48 p-2 text-xs text-center bg-[var(--accent-primary)] text-white rounded-md shadow-lg transform -translate-x-1/2 -translate-y-1/2 animate-fade-in`}>
                <div className={`absolute left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[var(--accent-primary)] -bottom-2`}></div>
                {note.text}
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignModal;
