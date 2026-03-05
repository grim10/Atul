import React, { useState, useEffect, useRef } from 'react';
import CloseIcon from './icons/CloseIcon';
import { useLiveSession } from './VoiceAssistant/useLiveSession';
import Visualizer from './VoiceAssistant/Visualizer';
import HolographicGrid from './VoiceAssistant/HolographicGrid';
import { InterviewQuestion, VoiceAssistantTranscript } from '../types';

interface DirectorsCutSessionProps {
  question: InterviewQuestion;
  onClose: () => void;
  theme: string;
}

const TranscriptLog: React.FC<{ transcripts: VoiceAssistantTranscript[] }> = React.memo(({ transcripts }) => {
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [transcripts]);

    return (
        <div ref={logRef} className="w-full h-full overflow-y-auto carousel-scrollbar pr-2">
            <div className="font-fira text-sm space-y-2">
                {transcripts.map((t) => (
                    <div key={t.id} className={`animate-transcript-in ${t.isFinal ? 'opacity-100' : 'opacity-60'}`}>
                        <span className={t.source === 'user' ? 'text-cyan-400' : 'text-[var(--accent-primary)]'}>
                            {t.source === 'user' ? 'YOU> ' : 'J.A.R.V.I.S.> '}
                        </span>
                        <span className="text-[var(--text-primary)] whitespace-pre-wrap">{t.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
});


const DirectorsCutSession: React.FC<DirectorsCutSessionProps> = ({ question, onClose, theme }) => {
    const {
        isConnected,
        isConnecting,
        isSpeaking,
        isListening,
        transcripts,
        error,
        connect,
        disconnect,
        inputAnalyserNode,
        outputAnalyserNode,
    } = useLiveSession();
    
    useEffect(() => {
        // Automatically connect when the component mounts with the selected question
        connect({ initialQuestion: question.question });
        
        // Automatically disconnect when the component unmounts
        return () => {
            disconnect();
        };
    }, [connect, disconnect, question.question]);


    const activeAnalyser = isSpeaking ? outputAnalyserNode : (isListening ? inputAnalyserNode : null);

    const getStatus = (): 'listening' | 'speaking' | 'thinking' | 'connecting' | 'error' => {
        if (error) return 'error';
        if (isConnecting) return 'connecting';
        if (!isConnected) return 'connecting'; // Treat non-connected as still connecting
        if (isSpeaking) return 'speaking';
        if (isListening) return 'listening';
        return 'thinking'; // Default to thinking if connected but not speaking/listening
    };

    const status = getStatus();

    const statusMap = {
        connecting: { text: "ESTABLISHING SECURE CHANNEL...", color: "text-glow-yellow" },
        listening: { text: "LISTENING FOR FOLLOW-UP", color: "text-glow-cyan" },
        thinking: { text: "ANALYZING...", color: "text-glow-cyan" },
        speaking: { text: "ANSWERING...", color: "text-glow-red" },
        error: { text: "CONNECTION FAILED", color: "text-glow-red" },
    };


    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full h-full bg-[var(--bg-main)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-primary)] shadow-2xl flex flex-col overflow-hidden relative">
                <header className="flex items-center justify-between p-4 flex-shrink-0 z-10 border-b border-[var(--border-primary)]">
                    <div className="flex items-center space-x-3">
                         <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></div>
                        <h2 className="font-bebas text-2xl tracking-widest text-[var(--text-primary)]">Director's Cut // Live Interview</h2>
                    </div>
                    <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                        <CloseIcon />
                    </button>
                </header>

                <main className="flex-1 flex flex-col overflow-hidden relative">
                    <HolographicGrid />
                    
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 text-center z-10">
                        <p className={`font-fira text-sm font-bold tracking-widest transition-all ${statusMap[status].color}`}>
                            {statusMap[status].text}
                        </p>
                    </div>

                    <div className="flex-grow flex items-center justify-center relative w-full aspect-square mx-auto -mt-8">
                        <Visualizer analyserNode={activeAnalyser} status={status} theme={theme} />
                    </div>
                    
                    <div className="flex-shrink-0 h-48 p-4 z-10 bg-[var(--bg-main)]/30 backdrop-blur-sm border-t border-[var(--border-primary)]">
                        <TranscriptLog transcripts={transcripts} />
                    </div>
                </main>
                 {error && <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-red-400 text-xs mt-3 z-20">{error}</p>}
            </div>
        </div>
    );
};

export default DirectorsCutSession;