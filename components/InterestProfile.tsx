

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PortfolioItem } from '../types';
import { getInterestProfileSummary } from '../services/geminiService';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import { useInView } from '../hooks/useInView';
import SparklesIcon from './icons/SparklesIcon';

interface InterestProfileProps {
    viewedItems: PortfolioItem[];
    savedItems: PortfolioItem[];
}

const InterestProfile: React.FC<InterestProfileProps> = ({ viewedItems, savedItems }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { threshold: 0.5 });
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [hasAnalyzed, setHasAnalyzed] = useState(false);

    const topTags = useMemo(() => {
        const tagCounts: Record<string, number> = {};
        [...viewedItems, ...savedItems].forEach(item => {
            item.tags.forEach(tag => {
                if (!tag.startsWith('micro:') && !tag.startsWith('rel:')) {
                    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
                }
            });
        });
        
        return Object.entries(tagCounts)
            .sort(([, countA], [, countB]) => countB - countA)
            .slice(0, 5)
            .map(([tag]) => tag);
    }, [viewedItems, savedItems]);

    const handleAnalyze = async () => {
        if (topTags.length < 3) return;
        setIsLoading(true);
        setHasAnalyzed(true);
        try {
            const result = await getInterestProfileSummary(topTags);
            setSummary(result);
        } catch (error) {
            console.error(error);
            setSummary("Could not generate AI analysis at this time.");
        } finally {
            setIsLoading(false);
        }
    };


    if (viewedItems.length < 3) {
        return null;
    }

    return (
        <section ref={sectionRef} className={`container mx-auto px-4 md:px-12 py-16 transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative rounded-2xl p-8 md:p-12 bg-[var(--bg-tertiary)]/50 backdrop-blur-lg border border-[var(--border-primary)] shadow-2xl">
                <div className="text-center">
                     <h2 className="font-bebas text-4xl md:text-5xl font-black text-[var(--text-primary)] text-shadow-lg tracking-wider">Your Interest Profile</h2>
                    <p className="mt-2 text-lg text-[var(--text-muted)] max-w-3xl mx-auto">
                        Based on your journey through the portfolio, here's what seems to interest you most.
                    </p>
                </div>

                <div className="mt-8 max-w-3xl mx-auto">
                    <div className="text-center">
                        <div className="mt-6">
                            <h4 className="font-semibold text-[var(--text-secondary)] mb-3">Top Interest Tags:</h4>
                            <div className="flex flex-wrap justify-center gap-2">
                                {topTags.map(tag => (
                                    <span key={tag} className="bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] text-sm font-semibold px-3 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8">
                            {isLoading ? (
                                <div className="flex items-center justify-center space-x-3 text-[var(--text-muted)] p-4">
                                    <BrainCircuitIcon className="w-6 h-6 animate-pulse" />
                                    <span>Analyzing activity...</span>
                                </div>
                            ) : summary ? (
                                <div className="p-4 bg-[var(--bg-main)]/20 rounded-lg animate-fade-in-subtle">
                                    <div
                                        className="prose prose-sm max-w-none text-[var(--text-secondary)]"
                                        dangerouslySetInnerHTML={{ __html: window.marked.parse(summary) }}
                                    />
                                </div>
                            ) : !hasAnalyzed && (
                                <button onClick={handleAnalyze} className="flex items-center justify-center mx-auto space-x-2 px-4 py-2 bg-[var(--accent-primary)]/80 text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105">
                                    <SparklesIcon className="w-5 h-5" />
                                    <span>Analyze My Interests</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InterestProfile;
