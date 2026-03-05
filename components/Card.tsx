import React, { useRef, useState } from 'react';
import { PortfolioItem } from '../types';
import PlusIcon from './icons/PlusIcon';
import CheckIcon from './icons/CheckIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import SparklesIcon from './icons/SparklesIcon';
import EarIcon from './icons/EarIcon';
import { useAudio } from '../hooks/useAudio';

interface CardProps {
  item: PortfolioItem;
  onClick: (item: PortfolioItem, element: HTMLElement | null) => void;
  isSaved: boolean;
  onToggleSave: (itemId: number) => void;
  isDimmed?: boolean;
  isTopPick?: boolean;
  isModalOpen?: boolean;
  generatedImageUrl?: string;
  onGenerateImage: (item: PortfolioItem) => void;
  isGeneratingImage: boolean;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
  isFocused?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ item, onClick, isSaved, onToggleSave, isDimmed, isTopPick, isModalOpen, generatedImageUrl, onGenerateImage, isGeneratingImage, onNarrate, narratingItemId, isNarratingLoading, isFocused }, ref) => {
  const { playSound } = useAudio();
  const [isHovering, setIsHovering] = useState(false);
  const hoverTimeoutRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    playSound('hover-sound');
    hoverTimeoutRef.current = window.setTimeout(() => {
        setIsHovering(true);
    }, 500); // Wait 500ms before playing video
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
    }
    setIsHovering(false);
  };
  
  const handleCardClick = () => {
    const cardElement = (ref as React.RefObject<HTMLDivElement>)?.current;
    onClick(item, cardElement);
  };
  
  const cardClasses = `
    group/card relative flex-shrink-0 w-80 sm:w-96 aspect-[16/9] bg-[var(--card-bg)] rounded-md overflow-hidden cursor-pointer
    transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]
    focus:outline-none 
    ${isFocused ? 'card-focus' : ''}
    ${isDimmed ? 'opacity-40 grayscale' : ''}
  `;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };
  
  const isCurrentlyNarrating = narratingItemId === item.id;
  
  return (
    <div
      ref={ref}
      className={cardClasses}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`View details for ${item.title}`}
      style={{
        opacity: isModalOpen && isDimmed === false ? 0 : undefined,
      }}
    >
      {isTopPick && <div className="top-pick-badge"></div>}
      
      <img src={generatedImageUrl || item.imageUrl} alt={item.title} className="w-full h-full object-cover" loading="lazy" />

      {item.videoUrl && (
          <div className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
              <video
                  key={item.id}
                  src={item.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
              />
          </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)]/80 via-[var(--bg-main)]/50 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
        {isGeneratingImage && (
            <div className="absolute inset-0 bg-[var(--bg-main)]/70 flex items-center justify-center">
                <div className="flex flex-col items-center">
                    <SparklesIcon className="w-8 h-8 text-[var(--accent-primary)] animate-pulse" />
                    <p className="text-xs mt-2 text-[var(--text-primary)]">Generating...</p>
                </div>
            </div>
        )}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform-gpu group-hover/card:delay-150 space-y-2">
          <div>
            <h4 className="text-lg font-bold truncate text-[var(--text-primary)] text-shadow">{item.title}</h4>
            <p className="text-xs text-[var(--text-secondary)] truncate">{item.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1">
            {item.tags
                .filter(tag => !tag.startsWith('micro:') && !tag.startsWith('rel:'))
                .slice(0, 3).map(tag => (
                <span key={tag} className="text-[10px] bg-[var(--tag-bg)] text-[var(--text-secondary)] px-2 py-0.5 rounded-full">{tag}</span>
            ))}
          </div>

          <div className="flex justify-between items-center pt-1">
            <div className="flex items-center space-x-2">
              <button 
                className={`w-9 h-9 flex items-center justify-center rounded-full border-2 transition-colors ${isSaved ? 'bg-[var(--text-primary)] text-[var(--bg-main)] border-[var(--text-primary)]' : 'border-[var(--text-muted)] text-[var(--text-primary)] hover:border-[var(--text-primary)]'}`}
                onClick={(e) => { e.stopPropagation(); onToggleSave(item.id); }}
                aria-label={isSaved ? `Remove ${item.title} from my list` : `Add ${item.title} to my list`}
              >
                {isSaved ? <CheckIcon /> : <PlusIcon />}
              </button>
              <button
                className={`w-9 h-9 flex items-center justify-center rounded-full border-2 transition-colors border-[var(--text-muted)] text-[var(--text-primary)] hover:border-[var(--text-primary)] disabled:opacity-50 disabled:cursor-not-allowed`}
                onClick={(e) => { e.stopPropagation(); onGenerateImage(item); }}
                aria-label={`Generate AI image for ${item.title}`}
                disabled={isGeneratingImage}
              >
                <SparklesIcon className="w-5 h-5" />
              </button>
              <button
                className={`w-9 h-9 flex items-center justify-center rounded-full border-2 transition-colors border-[var(--text-muted)] text-[var(--text-primary)] hover:border-[var(--text-primary)] disabled:opacity-50 disabled:cursor-not-allowed`}
                onClick={(e) => { e.stopPropagation(); onNarrate(item); }}
                aria-label={`Narrate image for ${item.title}`}
                disabled={isNarratingLoading}
              >
                {isCurrentlyNarrating && isNarratingLoading ? 
                  <div className="w-5 h-5 border-2 border-[var(--accent-primary)] border-t-transparent rounded-full animate-spin"></div> : 
                  <EarIcon className="w-5 h-5" />
                }
              </button>
            </div>
            <button 
                className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-[var(--text-muted)] text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors"
                onClick={(e) => { e.stopPropagation(); handleCardClick(); }}
                aria-label={`View details for ${item.title}`}
              >
                <ChevronDownIcon />
            </button>
          </div>
      </div>
    </div>
  );
});

export default Card;