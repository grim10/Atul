import React from 'react';
import { TourStep, TourChoice } from '../types';
import { useAudio } from '../hooks/useAudio';
import CompassIcon from './icons/CompassIcon';

interface GuidedTourChoiceProps {
  step: TourStep;
  onChoice: (choice: TourChoice) => void;
}

const ChoiceButton: React.FC<{ choice: TourChoice, onSelect: () => void }> = ({ choice, onSelect }) => {
    const { playSound } = useAudio();
    return (
        <button
            onClick={onSelect}
            onMouseEnter={() => playSound('hover-sound')}
            className="w-full text-center text-lg md:text-xl font-semibold text-slate-300 bg-black/30 border-2 border-slate-700 rounded-lg p-6
                       transition-all duration-300 ease-in-out
                       hover:bg-white/10 hover:text-white hover:border-white hover:scale-105"
        >
            {choice.label}
        </button>
    );
};

const GuidedTourChoice: React.FC<GuidedTourChoiceProps> = ({ step, onChoice }) => {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-prompt"
        >
            <div className="relative w-full max-w-3xl text-center">
                {step.title && (
                    <div className="flex items-center justify-center space-x-3 mb-4 text-red-500 animate-fade-in">
                        <CompassIcon className="w-6 h-6"/>
                        <h3 className="font-bebas text-2xl tracking-widest">{step.title}</h3>
                    </div>
                )}
                
                <h2 id="tour-prompt" className="text-3xl md:text-4xl font-bold text-white mb-12 text-shadow-lg">
                    {step.prompt}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-subtle" style={{ animationDelay: '300ms' }}>
                    <ChoiceButton 
                        choice={step.options[0]} 
                        onSelect={() => onChoice(step.options[0])} 
                    />
                    <ChoiceButton 
                        choice={step.options[1]} 
                        onSelect={() => onChoice(step.options[1])} 
                    />
                </div>
            </div>
        </div>
    );
};

export default GuidedTourChoice;