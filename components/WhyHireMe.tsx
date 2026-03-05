import React, { useRef } from 'react';
import { WHY_HIRE_ME_POINTS } from '../constants';
import { useInView } from '../hooks/useInView';
import WhyHireMeCard from './WhyHireMeCard';
import { PortfolioItem } from '../types';

interface WhyHireMeProps {
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
    onNavigate: (path: string) => void;
}

const WhyHireMe: React.FC<WhyHireMeProps> = ({ onCardClick, onNavigate }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { threshold: 0.2 });

    return (
        <section ref={sectionRef} className="relative py-20 bg-[var(--bg-main)]/20 overflow-hidden">
            <div className="absolute inset-0 bg-grid-[var(--accent-primary)]/10 [mask-image:linear-gradient(to_bottom,white_5%,transparent_50%)]"></div>
            <div className="relative z-10 container mx-auto px-4 md:px-12">
                <div className="text-center mb-12">
                    <h2 className="font-bebas text-4xl md:text-5xl font-black text-[var(--text-primary)] text-shadow-lg tracking-wider">Why Hire Me?</h2>
                    <p className="text-base md:text-lg text-[var(--text-muted)] mt-3 max-w-3xl mx-auto text-shadow">
                        I deliver a unique blend of technical innovation, strategic leadership, and data-driven results.
                    </p>
                </div>
                <div className="whm-grid grid grid-cols-1 md:grid-cols-3 gap-8">
                    {WHY_HIRE_ME_POINTS.map((point, index) => (
                        <WhyHireMeCard 
                            key={point.title} 
                            icon={point.icon}
                            title={point.title}
                            description={point.description}
                            index={index} 
                            isInView={isInView}
                            onCardClick={onCardClick}
                            onNavigate={onNavigate}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyHireMe;