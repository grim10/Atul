import React from 'react';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersGroupIcon from './icons/UsersGroupIcon';
import CogIcon from './icons/CogIcon';
import { PORTFOLIO_DATA } from '../constants';
import { PortfolioItem } from '../types';
import LinkIcon from './icons/LinkIcon';
import { useAudio } from '../hooks/useAudio';

const iconMap: { [key: string]: React.FC<{ className?: string }> } = {
    ChartBar: ChartBarIcon,
    BrainCircuit: BrainCircuitIcon,
    Cog: CogIcon,
    UsersGroup: UsersGroupIcon,
};

interface PlaybookItemProps {
    icon: string;
    title: string;
    description: string;
    relatedItemIds: number[];
    index: number;
    isInView: boolean;
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
}

const PlaybookItem: React.FC<PlaybookItemProps> = ({ icon, title, description, relatedItemIds, index, isInView, onCardClick }) => {
    const Icon = iconMap[icon];
    const { playSound } = useAudio();

    const relatedItems = relatedItemIds
        .map(id => PORTFOLIO_DATA.find(item => item.id === id))
        .filter(Boolean) as PortfolioItem[];

    return (
        <div
            className={`group/card relative rounded-xl h-full transition-all duration-500 ease-out [perspective:1000px]
            ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ 
                transitionDelay: `${index * 150}ms`,
             }}
             onMouseEnter={() => playSound('hover-sound')}
        >
            <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover/card:[transform:rotateY(180deg)] min-h-[280px]">
                {/* Front of the card */}
                <div className="absolute w-full h-full [backface-visibility:hidden] bg-[var(--bg-tertiary)]/50 backdrop-blur-md border border-[var(--border-primary)] rounded-xl overflow-hidden">
                    <div className="p-6 flex flex-col h-full space-y-4">
                        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-primary)] flex-shrink-0">
                            <Icon className="w-7 h-7 text-[var(--accent-primary)]" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--text-primary)] leading-tight">{title}</h3>
                        <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed flex-grow">
                            {description}
                        </p>
                    </div>
                </div>

                {/* Back of the card */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[var(--bg-secondary)] backdrop-blur-md border border-[var(--border-primary)] rounded-xl overflow-hidden">
                    <div className="p-6 flex flex-col h-full">
                        <h4 className="font-bold text-[var(--accent-primary)] mb-4">In Practice</h4>
                        <ul className="space-y-3 flex-grow">
                            {relatedItems.map(item => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => onCardClick(item, null)}
                                        className="w-full text-left flex items-start space-x-3 p-2 rounded-md hover:bg-[var(--bg-tertiary)] transition-colors"
                                    >
                                        <LinkIcon className="w-4 h-4 mt-1 text-slate-500 flex-shrink-0" />
                                        <span className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs text-center text-slate-500 mt-2">Click to see evidence</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaybookItem;