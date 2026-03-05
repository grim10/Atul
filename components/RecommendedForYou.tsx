

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PortfolioItem } from '../types';
import { getRecommendationReasons } from '../services/geminiService';
import { PORTFOLIO_DATA } from '../constants';
import SparklesIcon from './icons/SparklesIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import { useAudio } from '../hooks/useAudio';

interface RecommendedForYouProps {
    viewedItems: PortfolioItem[];
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
    generatedImages: Record<number, string>;
}

interface Recommendation {
    item: PortfolioItem;
    reason: string;
}

const RecommendationCard: React.FC<{ rec: Recommendation, onClick: () => void, generatedImageUrl?: string }> = ({ rec, onClick, generatedImageUrl }) => {
    return (
        <div
            onClick={onClick}
            className="group/rec relative flex-shrink-0 w-80 sm:w-96 aspect-[16/9] bg-slate-800 rounded-md overflow-hidden cursor-pointer
                       transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]"
        >
            <img src={generatedImageUrl || rec.item.imageUrl} alt={rec.item.title} className="w-full h-full object-cover group-hover/rec:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                <h4 className="text-lg font-bold truncate text-white text-shadow">{rec.item.title}</h4>
                <div className="flex items-start space-x-2 text-sm text-red-300 italic">
                    <SparklesIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>"{rec.reason}"</p>
                </div>
            </div>
        </div>
    );
};


const RecommendedForYou: React.FC<RecommendedForYouProps> = ({ viewedItems, onCardClick, generatedImages }) => {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const { playSound } = useAudio();

    useEffect(() => {
        const fetchRecommendations = async () => {
            
            const viewedItemIds = new Set(viewedItems.map(item => item.id));
            const allTagsFromViewed = new Set(viewedItems.flatMap(item => item.tags));

            const candidateItems = PORTFOLIO_DATA
                .filter(item => !viewedItemIds.has(item.id))
                .map(item => {
                    const sharedTags = item.tags.filter(tag => allTagsFromViewed.has(tag));
                    return { item, score: sharedTags.length };
                })
                .filter(candidate => candidate.score > 0)
                .sort((a, b) => b.score - a.score)
                .slice(0, 5) // Take top 5 candidates to send to AI
                .map(c => c.item);

            if (candidateItems.length < 2) {
                setIsLoading(false);
                return;
            }

            try {
                const reasons = await getRecommendationReasons(viewedItems, candidateItems);
                const recs = reasons.map(r => {
                    const item = PORTFOLIO_DATA.find(p => p.id === r.itemId);
                    return item ? { item, reason: r.reason } : null;
                }).filter(Boolean) as Recommendation[];
                setRecommendations(recs);
            } catch (error) {
                console.error("Failed to fetch recommendation reasons:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (viewedItems.length > 2 && !hasFetched) {
             setIsLoading(true);
             setHasFetched(true);
             fetchRecommendations();
        }
    }, [viewedItems, hasFetched]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (isLoading) {
        return (
            <section className="group/carousel relative portfolio-carousel">
                <h3 className="text-2xl font-bold mb-4 text-white pl-4 md:pl-12">Recommended For You</h3>
                <div className="pl-4 md:pl-12 flex items-center space-x-2 text-slate-400">
                    <SparklesIcon className="w-5 h-5 animate-pulse" />
                    <span>Analyzing your interests to find the best content...</span>
                </div>
            </section>
        );
    }
    
    if (recommendations.length === 0) {
        return null;
    }

    return (
        <section className="group/carousel relative portfolio-carousel" data-carousel-category="Recommended">
            <h3 className="text-2xl font-bold mb-4 text-white pl-4 md:pl-12">Recommended For You</h3>
            <div className="relative">
                <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-full bg-black/30 text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-black/60 transition-opacity flex items-center justify-center" aria-label="Scroll left">
                    <ChevronLeftIcon />
                </button>
                <div ref={scrollRef} className="flex overflow-x-auto space-x-2 sm:space-x-4 pb-8 carousel-scrollbar pl-4 md:pl-12">
                    {recommendations.map(rec => (
                        <RecommendationCard 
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
    );
};

export default RecommendedForYou;
