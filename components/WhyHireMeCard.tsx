import React, { useRef, useEffect } from 'react';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersGroupIcon from './icons/UsersGroupIcon';
import { PORTFOLIO_DATA } from '../constants';
import { PortfolioItem, DescriptionPart } from '../types';
import { useAudio } from '../hooks/useAudio';

const iconMap: { [key: string]: React.FC<{ className?: string }> } = {
    BrainCircuit: BrainCircuitIcon,
    ChartBar: ChartBarIcon,
    UsersGroup: UsersGroupIcon,
};

interface WhyHireMeCardProps {
    icon: string;
    title: string;
    description: DescriptionPart[];
    index: number;
    isInView: boolean;
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
    onNavigate: (path: string) => void;
}

const WhyHireMeCard: React.FC<WhyHireMeCardProps> = ({ icon, title, description, index, isInView, onCardClick, onNavigate }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { playSound } = useAudio();
    const Icon = iconMap[icon];

    useEffect(() => {
        const element = cardRef.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = (x / rect.width - 0.5) * -30; // Max 15 deg rotation
            const rotateX = (y / rect.height - 0.5) * 30; // Max 15 deg rotation

            element.style.setProperty('--rotateX', `${rotateX}deg`);
            element.style.setProperty('--rotateY', `${rotateY}deg`);
        };
        
        const handleMouseLeave = () => {
            element.style.setProperty('--rotateX', '0deg');
            element.style.setProperty('--rotateY', '0deg');
        }

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    const handleLinkClick = (e: React.MouseEvent, part: DescriptionPart) => {
        e.stopPropagation(); 
        if (part.type !== 'link') return;

        if (part.targetType === 'item') {
            const item = PORTFOLIO_DATA.find(p => p.id === part.targetId);
            if (item) {
                onCardClick(item, null);
            }
        } else if (part.targetType === 'page') {
            onNavigate(part.targetPath);
        }
    };

    return (
        <div
            ref={cardRef}
            className={`whm-card group/card relative rounded-xl border border-[var(--border-primary)] bg-[var(--bg-tertiary)]/50 backdrop-blur-md h-full transition-all duration-500 ease-out 
            ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ 
                transitionDelay: `${index * 150}ms`,
                transformStyle: 'preserve-3d',
             }}
        >
            <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full space-y-3" style={{ transform: 'translateZ(20px)' }}>
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--bg-secondary)] border border-[var(--border-primary)] flex-shrink-0" style={{ transform: 'translateZ(50px)' }}>
                    <Icon className="w-6 h-6 text-[var(--accent-primary)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] leading-tight" style={{ transform: 'translateZ(40px)' }}>{title}</h3>
                <p className="text-[var(--text-secondary)] font-light leading-relaxed text-left flex-grow m-0 break-words" style={{ transform: 'translateZ(30px)' }}>
                    {description.map((part, i) => {
                        if (part.type === 'text') {
                            return <span key={i}>{part.content}</span>;
                        }
                        return (
                            <button
                                key={i}
                                onClick={(e) => handleLinkClick(e, part)}
                                onMouseEnter={() => playSound('hover-sound')}
                                className="inline-block font-medium text-[var(--accent-primary)] hover:text-[var(--text-primary)] bg-[var(--accent-primary)]/10 hover:bg-[var(--accent-primary)]/30 rounded-md px-2 py-0.5 transition-all mx-0.5 focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
                            >
                                {part.content}
                            </button>
                        );
                    })}
                </p>
            </div>
        </div>
    );
};

export default WhyHireMeCard;