

import React, { useState, useEffect, useRef } from 'react';
import { PortfolioItem } from '../types';
import { getContextualRecommendations } from '../services/geminiService';
import { PORTFOLIO_DATA } from '../constants';
import SparklesIcon from './icons/SparklesIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import { useAudio } from '../hooks/useAudio';
import { useInView } from '../hooks/useInView';

interface ContextualRecommendationsProps {
    triggerItem: PortfolioItem;
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
    generatedImages: Record<number, string>;
}

interface Recommendation {
    item: PortfolioItem;
    reason: string;
}

const RecCard: React.FC<{ rec: Recommendation, onClick: () => void, generatedImageUrl?: string }> = ({ rec, onClick, generatedImageUrl }) => {
    return (
        <div
            onClick={onClick}
            className="group/rec relative flex-shrink-0 w-80 sm:w-96 aspect-[16/9] bg-slate-800 rounded-md overflow-hidden cursor-pointer
                       transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-105"
        >
            <img src={generatedImageUrl || rec.item.imageUrl} alt={rec.item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                <h4 className="text-md font-bold truncate text-white text-shadow">{rec.item.title}</h4>
                <div className="flex items-start space-x-2 text-xs text-red-300 italic opacity-0 group-hover/rec:opacity-100 transition-opacity duration-300">
                    <SparklesIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>"{rec.reason}"</p>
                </div>
            </div>
        </div>
    );
};

const ContextualRecommendations: React.FC<ContextualRecommendationsProps> = ({ triggerItem, onCardClick, generatedImages }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { threshold: 0.3 });
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);
    const { playSound } = useAudio();

    useEffect(() => {
        const fetchRecommendations = async () => {
            setIsLoading(true);
            try {
                const candidateItems = PORTFOLIO_DATA.filter(item => item.id !== triggerItem.id);
                const reasons = await getContextualRecommendations(triggerItem, candidateItems);
                const recs = reasons.map(r => {
                    const item = PORTFOLIO_DATA.find(p => p.id === r.itemId);
                    return item ? { item, reason: r.reason } : null;
                }).filter(Boolean) as Recommendation[];
                setRecommendations(recs);
            } catch (error) {
                console.error("Failed to fetch contextual recommendations:", error);
            } finally {
                setIsLoading(false);
            }
        };

        // Scroll the section into view when it appears
        if (sectionRef.current) {
            sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        fetchRecommendations();
    }, [triggerItem]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (isLoading && recommendations.length === 0) {
        return (
             <section className="container mx-auto px-4 md:px-12 py-8 animate-fade-in-subtle">
                 <h3 className="text-2xl font-bold mb-4 text-white pl-4 md:pl-12">Since you explored <span className="text-red-500">{triggerItem.title}</span>...</h3>
                 <div className="flex items-center space-x-2 text-slate-400 pl-4 md:pl-12">
                    <SparklesIcon className="w-5 h-5 animate-pulse" />
                    <span>Finding similar items...</span>
                 </div>
             </section>
        );
    }
    
    if (recommendations.length === 0) {
        return null;
    }

    return (
        <div ref={sectionRef} className={`container mx-auto px-4 md:px-12 py-8 transition-opacity duration-700 ease-out animate-fade-in-subtle ${isInView ? 'opacity-100' : 'opacity-0'}`}>
            <div className="animate-subtle-glow rounded-2xl">
                 <section className="group/carousel relative portfolio-carousel" data-carousel-category="Contextual">
                    <h3 className="text-2xl font-bold mb-4 text-white pl-4 md:pl-12">Since you explored <span className="text-red-500">{triggerItem.title}</span>...</h3>
                    <div className="relative">
                        <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-full bg-black/30 text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-black/60 transition-opacity flex items-center justify-center" aria-label="Scroll left">
                            <ChevronLeftIcon />
                        </button>
                        <div ref={scrollRef} className="flex overflow-x-auto space-x-2 sm:space-x-4 pb-8 carousel-scrollbar pl-4 md:pl-12">
                            {recommendations.map(rec => (
                                <RecCard 
                                    key={rec.item.id}
                                    rec={rec}
                                    onClick={() => { playSound('click-sound'); onCardClick(rec.item, null); }}
                                    generatedImageUrl={generatedImages[rec.item.id]}
                                />
                            ))}
                            <div className="flex-shrink-0 w-4 md:w-12 h-1"></div>
                        </div>
                        <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-full bg-black/30 text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-black/60 transition-opacity flex items-center justify-center" aria-label="Scroll right">
                            <ChevronRightIcon />
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ContextualRecommendations;