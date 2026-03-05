import React, { useMemo, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';
import { PortfolioItem } from '../types';
import ExperienceCard from './ExperienceCard';
import { useInView } from '../hooks/useInView';
import BriefcaseIcon from './icons/BriefcaseIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import { useAudio } from '../hooks/useAudio';

interface CareerArcProps {
    onItemClick: (item: PortfolioItem) => void;
    onNavigate: (path: string) => void;
}

const getStartYear = (subtitle: string = ''): number => {
  const match = subtitle.match(/(\d{4})/);
  return match ? parseInt(match[1], 10) : 0;
};

// Re-using the TimelineNode for visual consistency and interactivity
const TimelineNode: React.FC<{ isHovered: boolean }> = ({ isHovered }) => {
    return (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-800 border-4 border-[var(--bg-secondary)] z-20 flex items-center justify-center transition-all duration-500">
             <div className={`absolute w-full h-full rounded-full transition-all duration-300 ${isHovered ? 'animate-pulse-glow' : ''}`}></div>
             <BriefcaseIcon className={`w-4 h-4 transition-colors duration-500 ${isHovered ? 'text-white' : 'text-red-500'}`} />
        </div>
    );
};


const CareerArc: React.FC<CareerArcProps> = ({ onItemClick, onNavigate }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { threshold: 0.2 });
    const { playSound } = useAudio();
    const [hoveredItemId, setHoveredItemId] = useState<number | null>(null);

    const keyRoles = useMemo(() => {
        const experienceItems = PORTFOLIO_DATA.filter(item => item.category === 'Experience');
        const sorted = experienceItems.sort((a, b) => getStartYear(b.subtitle) - getStartYear(a.subtitle));
        
        const mostRecent = sorted[0]; 
        const productRole = sorted.find(item => item.tags.includes('Product'));
        const earlyRole = sorted.find(item => item.title.includes('Research Analyst')); 

        return [mostRecent, productRole, earlyRole].filter(Boolean) as PortfolioItem[];
    }, []);
    
    let lastYear = 0;

    return (
        <section ref={sectionRef} className={`py-20 bg-[var(--bg-secondary)]/30 transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
            <div className="container mx-auto px-4 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="font-bebas text-4xl md:text-5xl font-black text-[var(--text-primary)] text-shadow-lg tracking-wider">The Career Arc</h2>
                    <p className="text-base md:text-lg text-[var(--text-muted)] mt-3 max-w-3xl mx-auto text-shadow">
                        A journey of growth, from analyst to AI product leader.
                    </p>
                </div>
                
                <div className="relative w-full max-w-5xl mx-auto">
                    {/* Central Spine */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-slate-700/50 rounded-full" aria-hidden="true" />

                    <div className="relative flex flex-col items-center gap-y-12">
                        {keyRoles.map((item, index) => {
                            const cardRef = useRef<HTMLDivElement>(null);
                            const cardIsInView = useInView(cardRef, { threshold: 0.3, rootMargin: "0px 0px -100px 0px" });
                            const isRightSide = index % 2 !== 0;

                            const currentYear = getStartYear(item.subtitle);
                            const showYearMarker = currentYear !== lastYear;
                            if (showYearMarker) {
                                lastYear = currentYear;
                            }

                            return (
                                <React.Fragment key={item.id}>
                                    {showYearMarker && currentYear > 0 && (
                                        <div className="sticky top-20 z-30 my-4 w-full flex items-center justify-center">
                                            <div className="absolute w-full h-px bg-slate-700" />
                                            <h2 className="relative font-bebas text-3xl text-center font-black text-slate-400 tracking-widest z-10 bg-[var(--bg-secondary)]/30 px-4">
                                                SEASON {currentYear}
                                            </h2>
                                        </div>
                                    )}
                                    
                                    <div 
                                        className="relative w-full flex justify-center"
                                        onMouseEnter={() => setHoveredItemId(item.id)}
                                        onMouseLeave={() => setHoveredItemId(null)}
                                    >
                                        <div 
                                            ref={cardRef} 
                                            className={`
                                                relative w-full md:w-[calc(50%-4rem)]
                                                transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                                                ${cardIsInView ? 'opacity-100 transform-none' : 'opacity-0 scale-95'}
                                            `}
                                            style={{ 
                                                transform: cardIsInView ? 'none' : isRightSide ? 'translateX(30px)' : 'translateX(-30px)',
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
                                        
                                        <TimelineNode isHovered={hoveredItemId === item.id} />
                                    </div>
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>

                <div className="text-center mt-16">
                    <a
                        href="#/experience"
                        onClick={(e) => { e.preventDefault(); onNavigate('#/experience'); playSound('click-sound'); }}
                        onMouseEnter={() => playSound('hover-sound')}
                        className="group/cta inline-flex items-center justify-center px-6 py-3 bg-[var(--accent-primary)] text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105"
                    >
                        <span>Explore Full Timeline</span>
                        <ChevronRightIcon className="w-5 h-5 ml-2 transition-transform group-hover/cta:translate-x-1" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CareerArc;
