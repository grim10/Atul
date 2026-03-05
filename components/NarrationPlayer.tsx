import React from 'react';
import EarIcon from './icons/EarIcon';
import StopIcon from './icons/StopIcon';
import SpeakerWaveIcon from './icons/SpeakerWaveIcon';

interface NarrationPlayerProps {
    itemId: number | null;
    isLoading: boolean;
    text: string | null;
    error: string | null;
    isSpeaking: boolean;
    onCancel: () => void;
}

const NarrationPlayer: React.FC<NarrationPlayerProps> = ({ itemId, isLoading, text, error, isSpeaking, onCancel }) => {
    if (!itemId) return null;

    const content = () => {
        if (isLoading) {
            return (
                <>
                    <EarIcon className="w-5 h-5 animate-pulse text-red-400" />
                    <span className="font-semibold">J.A.R.V.I.S. is analyzing the image...</span>
                </>
            );
        }
        if (error) {
            return (
                <div className="flex flex-col">
                    <span className="font-semibold text-red-400">Narration Failed:</span>
                    <p className="text-sm">{error}</p>
                </div>
            );
        }
        if (text) {
            return (
                <>
                    {isSpeaking && <SpeakerWaveIcon className="w-5 h-5 text-red-400 flex-shrink-0" />}
                    <div 
                        className="flex-1 prose prose-sm max-w-none" 
                        dangerouslySetInnerHTML={{ __html: window.marked.parse(text) }}
                    />
                </>
            );
        }
        return null;
    };

    return (
        <div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-fade-in-subtle"
            role="alert"
            aria-live="assertive"
        >
            <div className="flex items-center space-x-4 p-4 bg-[var(--bg-secondary)] text-[var(--text-primary)] rounded-lg shadow-2xl border border-slate-700">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                   {content()}
                </div>
                <button
                    onClick={onCancel}
                    className="flex-shrink-0 p-2 bg-slate-700 hover:bg-red-600 rounded-full transition-colors"
                    aria-label="Stop narration"
                >
                    <StopIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default NarrationPlayer;