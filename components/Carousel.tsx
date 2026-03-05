import React, { useRef, useEffect } from 'react';
import Card from './Card';
import { PortfolioItem } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import InfoIcon from './icons/InfoIcon';

interface CarouselProps {
  title: string;
  items: PortfolioItem[];
  onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
  savedItems: number[];
  onToggleSave: (itemId: number) => void;
  activeCategory: string;
  isDevMode: boolean;
  curatedIds: number[];
  isModalOpen: boolean;
  generatedImages: Record<number, string>;
  onGenerateImage: (item: PortfolioItem) => void;
  generatingImageId: number | null;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
  category: string;
  focusedItemId: number | null;
  viewAllHref?: string;
  onNavigate?: (path: string) => void;
}

const Carousel: React.FC<CarouselProps> = ({ title, items, onCardClick, savedItems, onToggleSave, activeCategory, isDevMode, curatedIds, isModalOpen, generatedImages, onGenerateImage, generatingImageId, onNarrate, narratingItemId, isNarratingLoading, category, focusedItemId, viewAllHref, onNavigate }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    if (focusedItemId && cardRefs.current[focusedItemId]) {
      cardRefs.current[focusedItemId]?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [focusedItemId]);


  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.8
        : scrollLeft + clientWidth * 0.8;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="group/carousel relative portfolio-carousel" data-carousel-category={category}>
      <div className="flex justify-between items-center mb-4 pl-4 md:pl-12">
        <h3 className="text-2xl font-bold text-[var(--text-primary)]">{title}</h3>
        {viewAllHref && onNavigate && (
            <a 
              href={viewAllHref} 
              onClick={(e) => { 
                  e.preventDefault(); 
                  onNavigate(viewAllHref); 
              }}
              className="group/viewall flex items-center mr-4 md:mr-12 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span className="group-hover/viewall:underline">View All</span>
              <ChevronRightIcon className="w-5 h-5 ml-1 transition-transform group-hover/viewall:translate-x-1" />
            </a>
        )}
      </div>

      {isDevMode && (
          <div className="absolute top-0 right-4 bg-[var(--accent-secondary)]/80 text-white p-2 rounded-lg text-xs max-w-xs z-30 animate-fade-in-subtle">
              <InfoIcon className="w-4 h-4 inline mr-2" />
              <span className="font-bold">Dynamic Hover:</span> Pure CSS hover effects on the `carousel-items` container make sibling cards react.
          </div>
      )}
      <div className="relative">
        <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-full bg-[var(--translucent-bg)] text-[var(--text-primary)] opacity-0 group-hover/carousel:opacity-100 hover:bg-[var(--bg-main)]/60 transition-opacity flex items-center justify-center"
            aria-label="Scroll left"
        >
            <ChevronLeftIcon className="h-8 w-8" />
        </button>
        <div ref={scrollRef} className="flex overflow-x-auto space-x-2 sm:space-x-4 pb-8 carousel-scrollbar pl-4 md:pl-12 carousel-items">
          {items.map((item) => {
            const isFilteredByCategory = activeCategory !== 'All' && !item.tags.includes(activeCategory);
            const isDimmed = isFilteredByCategory;
            
            return (
              <Card 
                key={item.id} 
                item={item} 
                onClick={onCardClick} 
                isSaved={savedItems.includes(item.id)}
                onToggleSave={onToggleSave}
                isDimmed={isDimmed}
                isTopPick={curatedIds.includes(item.id)}
                isModalOpen={isModalOpen}
                generatedImageUrl={generatedImages[item.id]}
                onGenerateImage={onGenerateImage}
                isGeneratingImage={generatingImageId === item.id}
                onNarrate={onNarrate}
                narratingItemId={narratingItemId}
                isNarratingLoading={isNarratingLoading}
                isFocused={focusedItemId === item.id}
                ref={(el: HTMLDivElement | null) => { cardRefs.current[item.id] = el; }}
              />
            );
          })}
          <div className="flex-shrink-0 w-4 md:w-12 h-1"></div>
        </div>
         <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-full bg-[var(--translucent-bg)] text-[var(--text-primary)] opacity-0 group-hover/carousel:opacity-100 hover:bg-[var(--bg-main)]/60 transition-opacity flex items-center justify-center"
            aria-label="Scroll right"
        >
            <ChevronRightIcon className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
};

export default Carousel;