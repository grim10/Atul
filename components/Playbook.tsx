import React, { useRef } from 'react';
import { PLAYBOOK_PRINCIPLES } from '../constants';
import { useInView } from '../hooks/useInView';
import PlaybookItem from './PlaybookItem';
import { PortfolioItem } from '../types';

interface PlaybookProps {
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
}

const Playbook: React.FC<PlaybookProps> = ({ onCardClick }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { threshold: 0.2 });

    const blueprintStyle = `
        @keyframes blueprint-pan {
            0% { transform: translate(0, 0); }
            100% { transform: translate(-50px, -50px); }
        }
        .blueprint-bg {
            background-image:
                linear-gradient(var(--border-secondary) 1px, transparent 1px),
                linear-gradient(to right, var(--border-secondary) 1px, transparent 1px);
            background-size: 50px 50px;
            animation: blueprint-pan 10s linear infinite;
        }
        .blueprint-glow {
            background-image:
                radial-gradient(circle at 100% 100%, var(--accent-glow) 0%, transparent 30%),
                radial-gradient(circle at 0% 0%, var(--accent-glow) 0%, transparent 20%);
        }
    `;

    return (
        <section ref={sectionRef} className="relative py-20 bg-[var(--bg-secondary)] overflow-hidden">
            <style>{blueprintStyle}</style>
            <div className="absolute inset-0 blueprint-bg" />
            <div className="absolute inset-0 blueprint-glow opacity-50" />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--bg-main)] to-transparent" />
            
            <div className="relative z-10 container mx-auto px-4 md:px-12">
                <div className="text-center mb-12">
                    <h2 className="font-bebas text-4xl md:text-5xl font-black text-[var(--text-primary)] text-shadow-lg tracking-wider">My Playbook</h2>
                    <p className="text-base md:text-lg text-[var(--text-muted)] mt-3 max-w-3xl mx-auto text-shadow">
                        The core principles that guide my approach to product, people, and technology.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PLAYBOOK_PRINCIPLES.map((principle, index) => (
                        <PlaybookItem 
                            key={principle.title} 
                            icon={principle.icon}
                            title={principle.title}
                            description={principle.description}
                            relatedItemIds={principle.relatedItemIds}
                            index={index} 
                            isInView={isInView}
                            onCardClick={onCardClick}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Playbook;