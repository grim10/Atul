
import React, { useEffect, useState, useRef } from 'react';
import { PortfolioItem, ReactionType, StoredUserReactions, StoredAggregateReactions } from '../types';
import CloseIcon from './icons/CloseIcon';
import { getContextualRecommendations, generateSummaryForItem } from '../services/geminiService';
import SparklesIcon from './icons/SparklesIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import EarIcon from './icons/EarIcon';
import LightbulbIcon from './icons/LightbulbIcon';
import RocketLaunchIcon from './icons/RocketLaunchIcon';

interface ModalProps {
  item: PortfolioItem;
  onClose: () => void;
  persona: string;
  animationOrigin: DOMRect | null;
  allItems: PortfolioItem[];
  onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
  generatedImages: Record<number, string>;
  onGenerateImage: (item: PortfolioItem) => void;
  isGeneratingImage: boolean;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
  recsCache: React.MutableRefObject<Map<number, { item: PortfolioItem; reason: string }[]>>;
}

type AnimationState = 'entering' | 'entered' | 'exiting';

const MetadataItem: React.FC<{label: string, value: string}> = ({label, value}) => (
    <div>
        <span className="text-sm text-[var(--text-muted)]">{label}</span>
        <p className="text-base text-[var(--text-primary)] font-semibold">{value}</p>
    </div>
);

const Modal: React.FC<ModalProps> = ({ item, onClose, persona, animationOrigin, allItems, onCardClick, generatedImages, onGenerateImage, isGeneratingImage, onNarrate, narratingItemId, isNarratingLoading, recsCache }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [animationState, setAnimationState] = useState<AnimationState>('entering');
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);

  // New AI Feature States
  const [recommendations, setRecommendations] = useState<{item: PortfolioItem, reason: string}[]>([]);
  const [areRecsLoading, setAreRecsLoading] = useState(false);


  useEffect(() => {
    // Reset state when item changes for modal-to-modal navigation
    setSummary(null);
    setRecommendations([]);
    if (contentRef.current) {
        contentRef.current.scrollTo(0, 0);
    }
    
    // Fetch user reaction for this item
    const userReactions: StoredUserReactions = JSON.parse(localStorage.getItem('portfolio-user-reactions') || '{}');
    setUserReaction(userReactions[item.id] || null);

    // Fetch recommendations with caching
    const fetchRecs = async () => {
        if (recsCache.current.has(item.id)) {
            setRecommendations(recsCache.current.get(item.id)!);
            return;
        }

        setAreRecsLoading(true);
        try {
            const candidateItems = allItems.filter(i => i.id !== item.id);
            const recsWithReasons = await getContextualRecommendations(item, candidateItems);
            const recItems = recsWithReasons.map(rec => {
                const recItem = allItems.find(i => i.id === rec.itemId);
                return recItem ? { item: recItem, reason: rec.reason } : null;
            }).filter(Boolean) as {item: PortfolioItem, reason: string}[];
            
            setRecommendations(recItems);
            recsCache.current.set(item.id, recItems); // Cache the results
        } catch (error) {
            console.error("Failed to fetch contextual recommendations:", error);
        } finally {
            setAreRecsLoading(false);
        }
    };
    fetchRecs();

  }, [item, allItems, recsCache]);


  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement;
    
    const timer = requestAnimationFrame(() => {
      setAnimationState('entered');
    });
    
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'auto';
      cancelAnimationFrame(timer);
      triggerRef.current?.focus();
    };
  }, []); 

  const handleClose = () => {
    setAnimationState('exiting');
  };

  const onAnimationEnd = () => {
    if (animationState === 'exiting') {
        onClose();
    }
  };
  
  const handleReaction = (reaction: ReactionType) => {
    const newReaction = userReaction === reaction ? null : reaction;
    setUserReaction(newReaction);

    // Update user-specific reactions
    const userReactions: StoredUserReactions = JSON.parse(localStorage.getItem('portfolio-user-reactions') || '{}');
    if (newReaction) {
        userReactions[item.id] = newReaction;
    } else {
        delete userReactions[item.id];
    }
    localStorage.setItem('portfolio-user-reactions', JSON.stringify(userReactions));

    // Update aggregate reactions
    const aggregateReactions: StoredAggregateReactions = JSON.parse(localStorage.getItem('portfolio-aggregate-reactions') || '{}');
    if (!aggregateReactions[item.id]) {
        aggregateReactions[item.id] = { insightful: 0, innovative: 0 };
    }
    // Decrement old reaction if it existed
    if (userReaction) {
        aggregateReactions[item.id][userReaction] = Math.max(0, aggregateReactions[item.id][userReaction] - 1);
    }
    // Increment new reaction if it exists
    if (newReaction) {
        aggregateReactions[item.id][newReaction]++;
    }
    localStorage.setItem('portfolio-aggregate-reactions', JSON.stringify(aggregateReactions));
  };


  const handleGenerateSummary = async () => {
    setIsSummaryLoading(true);
    setSummaryError(null);
    try {
      const result = await generateSummaryForItem(item, persona);
      setSummary(result);
    } catch (error) {
      console.error(error);
      setSummaryError("Failed to generate summary. Please try again.");
    } finally {
      setIsSummaryLoading(false);
    }
  };
  
  const getModalStyle = (): React.CSSProperties => {
    if (animationOrigin && (animationState === 'entering' || animationState === 'exiting')) {
        const style: React.CSSProperties = {
            position: 'fixed',
            top: `${animationOrigin.top}px`,
            left: `${animationOrigin.left}px`,
            width: `${animationOrigin.width}px`,
            height: `${animationOrigin.height}px`,
            borderRadius: '0.375rem',
            transform: '', // Reset transform
        };
        return style;
    }
    return {};
  };

  const currentImageUrl = generatedImages[item.id] || item.imageUrl;
  const isCurrentlyNarrating = narratingItemId === item.id;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 transition-colors duration-300 ease-in-out ${animationState === 'entered' ? 'bg-[var(--bg-main)]/80 backdrop-blur-sm' : 'bg-transparent backdrop-blur-none'}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        ref={modalRef}
        className="bg-[var(--bg-tertiary)] max-w-4xl w-full h-full sm:max-h-[90vh] sm:rounded-2xl relative flex flex-col shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={getModalStyle()}
        data-state={animationState}
        onClick={(e) => e.stopPropagation()}
        onTransitionEnd={onAnimationEnd}
      >
        <div ref={contentRef} className={`relative h-full w-full overflow-y-auto transition-opacity duration-300 carousel-scrollbar ${animationState === 'entered' ? 'opacity-100 delay-300' : 'opacity-0'}`}>
          <div className="relative h-64 md:h-96 w-full flex-shrink-0">
              <img src={currentImageUrl} alt={item.title} className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-tertiary)] via-[var(--bg-tertiary)]/50 to-transparent"></div>
              
              <div className={`absolute inset-0 flex items-center justify-center bg-[var(--bg-main)]/70 transition-opacity duration-300 ${isGeneratingImage ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="flex flex-col items-center text-[var(--text-primary)]">
                      <SparklesIcon className="w-10 h-10 text-[var(--accent-primary)] animate-pulse" />
                      <p className="mt-2 font-semibold">Generating new image...</p>
                  </div>
              </div>
              
               <div className="absolute top-4 left-4 flex items-center space-x-2 z-10">
                  {!item.videoUrl && (
                      <button 
                          onClick={() => onGenerateImage(item)} 
                          disabled={isGeneratingImage}
                          className="text-[var(--text-primary)] bg-[var(--bg-main)]/60 rounded-full p-2 hover:bg-[var(--text-primary)] hover:text-[var(--bg-main)] transition-colors flex items-center space-x-2 disabled:opacity-50"
                      >
                          <SparklesIcon className="w-5 h-5" />
                          <span className="text-sm font-semibold hidden sm:block">Generate New Image</span>
                      </button>
                  )}
                   <button
                      onClick={() => onNarrate(item)}
                      disabled={isNarratingLoading}
                      className="text-[var(--text-primary)] bg-[var(--bg-main)]/60 rounded-full p-2 hover:bg-[var(--text-primary)] hover:text-[var(--bg-main)] transition-colors flex items-center space-x-2 disabled:opacity-50"
                      aria-label="Narrate image with AI"
                  >
                      {isCurrentlyNarrating && isNarratingLoading ?
                          <div className="w-5 h-5 border-2 border-[var(--accent-primary)] border-t-transparent rounded-full animate-spin"></div> :
                          <EarIcon className="w-5 h-5" />
                      }
                      <span className="text-sm font-semibold hidden sm:block">Narrate Image</span>
                  </button>
              </div>
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-[var(--text-primary)] bg-[var(--bg-main)]/60 rounded-full p-2 hover:bg-[var(--text-primary)] hover:text-[var(--bg-main)] z-10 transition-colors"
                aria-label="Close"
              >
                <CloseIcon />
              </button>
          </div>

          <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                      <div>
                        <h2 id="modal-title" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">{item.title}</h2>
                        {item.subtitle && <p className="text-lg sm:text-xl text-[var(--text-secondary)] mt-1">{item.subtitle}</p>}
                      </div>
                      <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">{item.description}</p>
                      
                      <div className="bg-[var(--bg-main)]/20 p-4 rounded-lg border-l-4 border-[var(--accent-primary)]">
                           <div className="flex justify-between items-start mb-3">
                              <h3 className="text-xl font-semibold text-[var(--text-primary)] flex items-center">
                                  <SparklesIcon className="text-[var(--accent-primary)] mr-2 w-6 h-6" />
                                  J.A.R.V.I.S. Analysis
                              </h3>
                              <span className="text-xs font-semibold bg-[var(--accent-secondary)]/80 text-white px-2 py-1 rounded-full">for {persona}</span>
                          </div>
                          {isSummaryLoading ? (
                             <div className="flex items-center space-x-2">
                                 <span className="text-sm text-[var(--text-muted)]">Generating summary...</span>
                             </div>
                          ) : summary ? (
                              <div
                                  className="prose prose-sm max-w-none prose-blockquote !text-[var(--text-secondary)]"
                                  dangerouslySetInnerHTML={{ __html: window.marked.parse(summary) }}
                              />
                          ) : (
                              <button
                                  onClick={handleGenerateSummary}
                                  className="flex items-center justify-center text-sm px-4 py-2 bg-[var(--accent-primary)]/80 text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105 disabled:bg-[var(--text-muted)]"
                                  disabled={isSummaryLoading}
                              >
                                  Generate Personalized Summary
                              </button>
                          )}
                          {summaryError && <p className="text-red-400 text-sm mt-2">{summaryError}</p>}
                      </div>

                      <div>
                          <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-[var(--accent-primary)]">Key Details & Achievements</h3>
                          <ul className="space-y-3 text-[var(--text-secondary)]">
                              {item.details.map((detail, index) => (
                                  <li key={index} className="flex items-start">
                                      <CheckCircleIcon className="w-5 h-5 text-[var(--accent-primary)] mr-3 mt-1 flex-shrink-0"/>
                                      <span>{detail}</span>
                                  </li>
                              ))}
                          </ul>
                      </div>
                      
                      <div className="border-t border-[var(--border-primary)] pt-6">
                          <h3 className="text-xl font-semibold mb-3 text-[var(--accent-primary)]">Was this useful?</h3>
                          <div className="flex items-center space-x-4">
                              <button 
                                  onClick={() => handleReaction('insightful')}
                                  className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${userReaction === 'insightful' ? 'bg-[var(--accent-primary)]/20 border-[var(--accent-primary)] text-[var(--text-primary)]' : 'border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/10'}`}
                              >
                                  <LightbulbIcon className="w-5 h-5"/> <span>Insightful</span>
                              </button>
                              <button
                                  onClick={() => handleReaction('innovative')}
                                  className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${userReaction === 'innovative' ? 'bg-[var(--accent-primary)]/20 border-[var(--accent-primary)] text-[var(--text-primary)]' : 'border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/10'}`}
                              >
                                  <RocketLaunchIcon className="w-5 h-5"/> <span>Innovative</span>
                              </button>
                          </div>
                      </div>
                  </div>
                  <div className="lg:col-span-1 space-y-8">
                      <div className="bg-[var(--bg-main)]/20 p-4 rounded-lg space-y-4">
                          <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">Metadata</h4>
                          {item.metadata && Object.entries(item.metadata).map(([key, value]) => (
                              <MetadataItem key={key} label={key} value={value} />
                          ))}
                           <div className="flex flex-wrap gap-2 pt-2">
                              {item.tags
                                  .filter(tag => !tag.startsWith('micro:') && !tag.startsWith('rel:'))
                                  .map(tag => (
                                  <span key={tag} className="bg-[var(--tag-bg)] text-[var(--text-secondary)] text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                              ))}
                          </div>
                      </div>

                      <div>
                          <h4 className="text-lg font-bold text-[var(--accent-primary)] mb-4">Binge Next</h4>
                          {areRecsLoading ? (
                              <p className="text-[var(--text-muted)] text-sm">Finding your next highlight...</p>
                          ) : recommendations.length > 0 ? (
                              <div className="grid grid-cols-1 gap-4">
                                  {recommendations.map(rec => (
                                      <div key={rec.item.id} className="group/rec flex items-start space-x-4 p-3 rounded-md hover:bg-[var(--bg-main)]/50 cursor-pointer transition-colors" onClick={() => onCardClick(rec.item, null)}>
                                          <img src={generatedImages[rec.item.id] || rec.item.imageUrl} alt={rec.item.title} className="w-28 h-16 object-cover rounded-md flex-shrink-0" />
                                          <div>
                                              <h5 className="font-bold text-[var(--text-primary)] group-hover/rec:text-[var(--accent-primary)] transition-colors">{rec.item.title}</h5>
                                              <p className="text-sm text-[var(--text-muted)] mt-1 italic">"{rec.reason}"</p>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          ) : (
                              <p className="text-[var(--text-muted)] text-sm">No recommendations available at this time.</p>
                          )}
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
