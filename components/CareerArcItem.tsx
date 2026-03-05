import React, { useRef } from 'react';
import { PortfolioItem } from '../types';
import { useInView } from '../hooks/useInView';
import { useAudio } from '../hooks/useAudio';

interface CareerArcItemProps {
    item: PortfolioItem;
    isRight: boolean;
    onItemClick: (item: PortfolioItem) => void;
}

const getStartYear = (subtitle: string = ''): number => {
  const match = subtitle.match(/(\d{4})/);
  return match ? parseInt(match[1], 10) : 0;
};

const CareerArcItem: React.FC<CareerArcItemProps> = ({ item, isRight, onItemClick }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { threshold: 0.5 });
    const { playSound } = useAudio();
    const year = getStartYear(item.subtitle);

    const containerClasses = `
        relative w-full flex
        ${isRight ? 'justify-start' : 'justify-end'}
    `;

    const contentClasses = `
        w-full md:w-5/12 p-4
        transition-all duration-700 ease-out
        ${isInView ? 'opacity-100 transform-none' : 'opacity-0'}
        ${isRight ? 'md:pl-16' : 'md:pr-16 text-right'}
    `;

    const transformStyle = isInView ? 'none' : isRight ? 'translateX(-30px)' : 'translateX(30px)';

    return (
        <div ref={ref} className={containerClasses}>
            <div className={contentClasses} style={{ transform: transformStyle }}>
                <p className="font-bebas text-3xl font-bold text-[var(--accent-primary)]">{year}</p>
                <h4 className="text-xl font-bold text-[var(--text-primary)] mt-1">{item.title}</h4>
                <p className="text-md text-[var(--text-secondary)]">{item.subtitle?.split(' (')[0]}</p>
                <button
                    onClick={() => onItemClick(item)}
                    onMouseEnter={() => playSound('hover-sound')}
                    className="mt-3 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--text-primary)] hover:underline"
                >
                    View Details
                </button>
            </div>
        </div>
    );
};

export default CareerArcItem;
