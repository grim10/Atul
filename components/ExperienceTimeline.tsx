import React, { useMemo, useRef, useState, useEffect } from 'react';
import { PortfolioItem } from '../types';
import ExperienceCard from './ExperienceCard';
import { useInView } from '../hooks/useInView';
import BriefcaseIcon from './icons/BriefcaseIcon';

interface ExperienceTimelineProps {
  items: PortfolioItem[];
  onItemClick: (item: PortfolioItem) => void;
}

const getStartYear = (subtitle: string = ''): number => {
  const match = subtitle.match(/(\d{4})/);
  return match ? parseInt(match[1], 10) : 0;
};

const TimelineNode: React.FC<{ isHovered: boolean }> = ({ isHovered }) => {
    return (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-800 border-4 border-slate-900 z-20 flex items-center justify-center transition-all duration-500">
             <div className={`absolute w-full h-full rounded-full transition-all duration-300 ${isHovered ? 'animate-pulse-glow' : ''}`}></div>
             <BriefcaseIcon className={`w-4 h-4 transition-colors duration-500 ${isHovered ? 'text-white' : 'text-red-500'}`} />
        </div>
    );
};

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ items, onItemClick }) => {
  const [hoveredItemId, setHoveredItemId] = useState<number | null>(null);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const yearA = getStartYear(a.subtitle);
      const yearB = getStartYear(b.subtitle);
      if (yearB !== yearA) return yearB - yearA;
      return b.id - a.id;
    });
  }, [items]);

  let lastYear = 0;

  return (
    <div className="relative w-full max-w-5xl mx-auto py-8">
      {/* Central Spine */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-slate-800 rounded-full" aria-hidden="true" />
      
      <div className="relative flex flex-col items-center gap-y-12">
        {sortedItems.map((item, index) => {
          const cardRef = useRef<HTMLDivElement>(null);
          const isInView = useInView(cardRef, { threshold: 0.3, rootMargin: "0px 0px -100px 0px" });
          const isRightSide = index % 2 !== 0;

          const currentYear = getStartYear(item.subtitle);
          const showYearMarker = currentYear !== lastYear;
          if (showYearMarker) {
            lastYear = currentYear;
          }

          const cardContainerClasses = `
            relative w-full md:w-[calc(50%-4rem)]
            transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
            ${isInView ? 'opacity-100 transform-none' : 'opacity-0 scale-95'}
          `;

          return (
            <React.Fragment key={item.id}>
              {showYearMarker && currentYear > 0 && (
                <div className="sticky top-20 z-30 my-4 w-full flex items-center justify-center">
                  <div className="absolute w-full h-px bg-slate-700" />
                  <h2 className="relative font-bebas text-3xl text-center font-black text-slate-400 tracking-widest z-10 bg-[var(--bg-main)] px-4">
                    SEASON {currentYear}
                  </h2>
                </div>
              )}
              
              <div 
                className="relative w-full flex justify-center"
                onMouseEnter={() => setHoveredItemId(item.id)}
                onMouseLeave={() => setHoveredItemId(null)}
              >
                  {/* Card Container */}
                  <div 
                    ref={cardRef} 
                    className={cardContainerClasses}
                    style={{ 
                        transform: isInView ? 'none' : isRightSide ? 'translateX(30px)' : 'translateX(-30px)',
                        marginLeft: isRightSide ? 'calc(50% + 4rem)' : '0',
                        marginRight: !isRightSide ? 'calc(50% + 4rem)' : '0',
                    }}
                  >
                      <ExperienceCard item={item} onItemClick={onItemClick} />
                      {/* Pointer */}
                      <div className={`
                        absolute top-10 w-4 h-4 bg-slate-800 rotate-45 z-0 transition-colors duration-300
                        ${isRightSide ? '-left-2' : '-right-2'}
                        ${hoveredItemId === item.id ? 'bg-red-500' : 'bg-slate-800'}
                      `}></div>
                  </div>
                  
                  {/* Central Node */}
                  <TimelineNode isHovered={hoveredItemId === item.id} />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ExperienceTimeline;