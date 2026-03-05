import React, { useMemo } from 'react';
import { PortfolioItem, InterviewQuestion } from '../types';
import { DIRECTORS_CUT_QUESTIONS } from '../constants';
import { useInView } from '../hooks/useInView';
import { useMouseGlow } from '../hooks/useMouseGlow';
import { useAudio } from '../hooks/useAudio';
import SparklesIcon from './icons/SparklesIcon';
import MicrophoneIcon from './icons/MicrophoneIcon';

interface DirectorsCutProps {
    viewedItems: PortfolioItem[];
    savedItems: PortfolioItem[];
    onQuestionSelect: (question: InterviewQuestion) => void;
}

const DirectorsCut: React.FC<DirectorsCutProps> = ({ viewedItems, savedItems, onQuestionSelect }) => {
    const sectionRef = useMouseGlow<HTMLDivElement>();
    const isInView = useInView(sectionRef, { threshold: 0.3 });
    const { playSound } = useAudio();

    const recommendedQuestions = useMemo(() => {
        if (viewedItems.length === 0 && savedItems.length === 0) {
            // Show a few default, high-level questions if no activity
            return DIRECTORS_CUT_QUESTIONS.filter(q => [101, 102, 106].includes(q.id));
        }

        const userTags = new Set([
            ...viewedItems.flatMap(item => [item.id, ...item.tags]),
            ...savedItems.flatMap(item => [item.id, ...item.tags])
        ]);

        const scoredQuestions = DIRECTORS_CUT_QUESTIONS.map(question => {
            // FIX: Replaced reduce with filter().length for clarity and to resolve potential type inference issues.
            const score = question.tags.filter(tag => userTags.has(tag)).length;
            return { ...question, score };
        });

        return scoredQuestions
            .filter(q => q.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

    }, [viewedItems, savedItems]);

    if (recommendedQuestions.length === 0) return null;

    return (
        <section className={`container mx-auto px-4 md:px-12 py-16 transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div
                ref={sectionRef}
                className="group relative rounded-2xl overflow-hidden p-8 md:p-12 bg-slate-900/50 backdrop-blur-lg border border-white/10 shadow-2xl shadow-black/50"
            >
                {/* Mouse-tracking Glow Effect */}
                <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                        background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(229, 9, 20, 0.1), transparent 40%)',
                    }}
                />
                
                <div className="relative z-10 text-center">
                    <h2 className="font-bebas text-4xl md:text-5xl font-black text-white text-shadow-lg tracking-wider">Director's Cut</h2>
                    <p className="mt-4 text-lg text-slate-300/90 max-w-3xl mx-auto text-shadow">
                        Based on your activity, J.A.R.V.I.S. has prepared some deep-dive questions. Select one to start a live interview.
                    </p>
                     <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                        {recommendedQuestions.map((q) => (
                             <button
                                key={q.id}
                                onClick={() => onQuestionSelect(q)}
                                onMouseEnter={() => playSound('hover-sound')}
                                className="group/btn relative text-left p-4 bg-black/30 border border-slate-700 rounded-lg transition-all duration-300 hover:bg-white/10 hover:border-white hover:scale-105"
                             >
                                <span className="absolute top-3 right-3 text-slate-600 group-hover/btn:text-red-500 transition-colors">
                                    <MicrophoneIcon className="w-5 h-5" />
                                </span>
                                <p className="font-semibold text-slate-200">{q.question}</p>
                             </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DirectorsCut;
