import React, { useState, useMemo } from 'react';
import { PortfolioItem } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import InfoIcon from './icons/InfoIcon';

interface ExperienceCardProps {
  item: PortfolioItem;
  onItemClick: (item: PortfolioItem) => void;
}

const parseSubtitle = (subtitle?: string): { company: string; dates: string } => {
    if (!subtitle) return { company: '', dates: '' };
    const match = subtitle.match(/(.*) \((.*)\)/);
    if (match && match.length === 3) {
        return { company: match[1].trim(), dates: match[2].trim() };
    }
    return { company: subtitle, dates: '' };
};

// Generates a unique, abstract SVG pattern based on the company name
const CompanyLogo: React.FC<{ company: string }> = ({ company }) => {
    const pattern = useMemo(() => {
        let hash = 0;
        for (let i = 0; i < company.length; i++) {
            hash = company.charCodeAt(i) + ((hash << 5) - hash);
        }

        const shapes = [];
        for (let i = 0; i < 6; i++) {
            const h = (hash + i * 30) % 360;
            const s = 50 + ((hash + i * 15) % 30);
            const l = 40 + ((hash + i * 10) % 20);
            const color = `hsl(${h}, ${s}%, ${l}%)`;
            const cx = 25 + ((hash >> (i*2)) & 15) * 3;
            const cy = 25 + ((hash >> (i*3)) & 15) * 3;
            const r = 5 + ((hash >> (i*4)) & 15);
            shapes.push(<circle key={i} cx={cx} cy={cy} r={r} fill={color} opacity="0.7" />);
        }
        return shapes;
    }, [company]);
    
    return (
        <div className="w-12 h-12 rounded-lg bg-[var(--bg-secondary)] flex-shrink-0 overflow-hidden relative">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                <defs>
                    <filter id="blur-filter">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
                    </filter>
                </defs>
                <g filter="url(#blur-filter)">{pattern}</g>
            </svg>
             <div className="absolute inset-0 bg-black/30"></div>
             <span className="absolute inset-0 flex items-center justify-center font-bold text-xl text-white" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.7)'}}>
                {company.charAt(0).toUpperCase()}
            </span>
        </div>
    );
};

const ExperienceCard: React.FC<ExperienceCardProps> = ({ item, onItemClick }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { company, dates } = parseSubtitle(item.subtitle);
    const isPresent = dates.includes('Present');

    return (
        <div className="relative z-10 bg-[var(--bg-tertiary)]/70 backdrop-blur-md rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_var(--accent-glow)] border border-[var(--border-primary)]/50 transform hover:-translate-y-2 hover:scale-[1.03]">
            <div className="p-5">
                <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                        <CompanyLogo company={company} />
                        <div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)] leading-tight">{item.title}</h3>
                            <p className="text-md text-[var(--text-secondary)] font-medium">{company}</p>
                            <p className="text-sm font-semibold text-[var(--accent-primary)] mt-1 flex items-center">
                                <span>{dates}</span>
                                {isPresent && (
                                    <span className="ml-3 inline-flex items-center rounded-full bg-green-500/20 px-2.5 py-0.5 text-xs font-medium text-green-300">
                                        <svg className="-ml-0.5 mr-1.5 h-2 w-2 text-green-400" fill="currentColor" viewBox="0 0 8 8">
                                            <circle cx={4} cy={4} r={3} />
                                        </svg>
                                        Present
                                    </span>
                                )}
                            </p>
                        </div>
                    </div>
                </div>
                
                 <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags
                        .filter(tag => !tag.startsWith('micro:') && !tag.startsWith('rel:'))
                        .slice(0, 7)
                        .map(tag => (
                        <span key={tag} className="text-xs font-semibold bg-[var(--tag-bg)] text-[var(--text-secondary)] px-2.5 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>

                <p className="text-[var(--text-secondary)] mt-4 text-sm font-light border-t border-[var(--border-primary)] pt-4">{item.description}</p>
            </div>
            
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex justify-between items-center text-left py-2 px-5 bg-[var(--bg-secondary)]/30 hover:bg-[var(--bg-secondary)]/60 transition-colors border-t border-[var(--border-primary)]"
                aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                aria-expanded={isExpanded}
            >
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Key Achievements</span>
                <span
                    className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-transform duration-300"
                    style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                    <ChevronDownIcon />
                </span>
            </button>

            <div 
                className={`transition-[max-height,opacity] duration-700 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="bg-[var(--bg-secondary)]/50 px-5 pb-5">
                    <div className="pt-4">
                         <ul className="space-y-3 text-[var(--text-muted)]">
                            {item.details.map((detail, index) => (
                                <li key={index} className="flex items-start text-sm">
                                    <CheckCircleIcon className="w-5 h-5 mr-2 mt-0.5 text-[var(--accent-primary)] flex-shrink-0" />
                                    <span>{detail}</span>
                                </li>
                            ))}
                        </ul>
                        <button 
                            onClick={() => onItemClick(item)}
                            className="text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--text-primary)] mt-4 flex items-center space-x-2"
                        >
                            <InfoIcon className="w-4 h-4" />
                            <span>View Full Details & AI Summary</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExperienceCard;