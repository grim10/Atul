import React, { useState, useEffect, useRef, useCallback } from 'react';
import CloseIcon from '../icons/CloseIcon';
import MicrophoneIcon from '../icons/MicrophoneIcon';
import StopCircleIcon from '../icons/StopCircleIcon';
import CogIcon from '../icons/CogIcon';
import { useLiveSession } from './useLiveSession';
import Visualizer from './Visualizer';
import HolographicGrid from './HolographicGrid';

interface VoiceAssistantProps {
  onClose: () => void;
  theme: string;
}

const TranscriptLog: React.FC<{ transcripts: any[] }> = React.memo(({ transcripts }) => {
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [transcripts]);

    return (
        <div ref={logRef} className="w-full h-full overflow-y-auto carousel-scrollbar pr-2">
            <div className="font-fira text-sm space-y-2">
                {transcripts.map((t, index) => (
                    <div key={t.id} className={`animate-transcript-in ${t.isFinal ? 'opacity-100' : 'opacity-60'}`}>
                        <span className={t.source === 'user' ? 'text-cyan-400' : 'text-[var(--accent-primary)]'}>
                            {t.source === 'user' ? 'USER> ' : 'J.A.R.V.I.S.> '}
                        </span>
                        <span className="text-[var(--text-primary)] whitespace-pre-wrap">{t.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
});

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onClose, theme }) => {
    const {
        isConnected,
        isConnecting,
        isDisconnecting,
        isSpeaking,
        isListening,
        transcripts,
        error,
        connect,
        disconnect,
        inputAnalyserNode,
        outputAnalyserNode,
    } = useLiveSession();

    const [isBooting, setIsBooting] = useState(true);
    const [showSettings, setShowSettings] = useState(false);
    const [selectedVoice, setSelectedVoice] = useState('Zephyr');
    const [isLowLatency, setIsLowLatency] = useState(false);
    
    const voices = ['Zephyr', 'Puck', 'Charon', 'Kore', 'Fenrir'];
    const isThinking = isConnected && !isListening && !isSpeaking && !isConnecting && !isDisconnecting;
    const activeAnalyser = isSpeaking ? outputAnalyserNode : (isListening ? inputAnalyserNode : null);

    useEffect(() => {
        const timer = setTimeout(() => setIsBooting(false), 2000); // Boot animation duration
        return () => clearTimeout(timer);
    }, []);

    const getStatus = (): 'idle' | 'listening' | 'speaking' | 'thinking' | 'connecting' | 'disconnecting' | 'error' | 'booting' => {
        if (isBooting) return 'booting';
        if (error) return 'error';
        if (isDisconnecting) return 'disconnecting';
        if (isConnecting) return 'connecting';
        if (!isConnected) return 'idle';
        if (isSpeaking) return 'speaking';
        if (isThinking) return 'thinking';
        if (isListening) return 'listening';
        return 'idle';
    };

    const status = getStatus();

    const statusMap = {
        booting: { text: "INITIALIZING J.A.R.V.I.S. INTERFACE", color: "text-glow-yellow" },
        idle: { text: "SESSION STANDBY", color: "text-[var(--text-muted)]" },
        connecting: { text: "ESTABLISHING CONNECTION...", color: "text-glow-yellow" },
        disconnecting: { text: "CLOSING SESSION...", color: "text-[var(--text-muted)]" },
        listening: { text: "LISTENING", color: "text-glow-cyan" },
        thinking: { text: "ANALYZING...", color: "text-glow-cyan" },
        speaking: { text: "GENERATING RESPONSE", color: "text-glow-red" },
        error: { text: "CONNECTION FAILED", color: "text-glow-red" },
    };

    const handleContainerClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={handleContainerClick}
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full max-w-3xl h-[90vh] max-h-[800px] bg-[var(--bg-main)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-primary)] shadow-2xl flex flex-col overflow-hidden relative">
                {isBooting && (
                    <div className="absolute inset-0 z-50 pointer-events-none boot-vignette">
                        <div className="boot-scanline"></div>
                    </div>
                )}
                
                <header className="flex items-center justify-between p-4 flex-shrink-0 z-10 border-b border-[var(--border-primary)]">
                    <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full transition-colors ${isConnected ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`}></div>
                        <h2 className="font-bebas text-2xl tracking-widest text-[var(--text-primary)]">J.A.R.V.I.S. AI</h2>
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
                    
                    <div className="flex-shrink-0 h-40 p-4 z-10 bg-[var(--bg-main)]/30 backdrop-blur-sm border-t border-[var(--border-primary)]">
                        <TranscriptLog transcripts={transcripts} />
                    </div>
                </main>

                <footer className="p-4 flex-shrink-0 z-10">
                    <div className="flex items-center justify-center space-x-4">
                        <button
                            onClick={isConnected ? disconnect : () => connect({ voiceName: selectedVoice, isLowLatency })}
                            disabled={isConnecting || isDisconnecting || isBooting}
                            className={`relative w-20 h-20 rounded-full border-2 transition-all duration-300 flex items-center justify-center
                                ${status === 'listening' ? 'border-cyan-400 text-cyan-400 shadow-[0_0_20px_#0CF0FF]' :
                                 status === 'speaking' || status === 'thinking' ? 'border-[var(--accent-primary)] text-[var(--accent-primary)] shadow-[0_0_20px_var(--accent-glow)]' :
                                 'border-[var(--text-muted)] text-[var(--text-primary)] hover:border-[var(--text-primary)]'}
                                 disabled:border-[var(--border-secondary)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed`}
                        >
                            <div className={`absolute inset-0 rounded-full scale-150 ${status === 'listening' ? 'animate-ping bg-cyan-400 opacity-30' : ''}`}></div>
                           {isConnected ? <StopCircleIcon className="w-10 h-10" /> : <MicrophoneIcon className="w-10 h-10" />}
                        </button>

                         <button
                            onClick={() => setShowSettings(s => !s)}
                            disabled={isConnected || isConnecting || isDisconnecting}
                            className="absolute right-4 bottom-8 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                            aria-label="Open settings"
                        >
                            <CogIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {showSettings && !isConnected && !isConnecting && (
                        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 w-full max-w-sm p-4 bg-[var(--bg-main)]/50 backdrop-blur-md rounded-lg border border-[var(--border-primary)] animate-fade-in-subtle z-20">
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Voice Persona</label>
                                <div className="flex flex-wrap gap-2">
                                    {voices.map(voice => (
                                        <button
                                            key={voice}
                                            onClick={() => setSelectedVoice(voice)}
                                            className={`px-3 py-1 text-sm rounded-full border-2 transition-colors ${selectedVoice === voice ? 'bg-[var(--accent-primary)] border-[var(--accent-secondary)] text-white' : 'border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}
                                        >
                                            {voice}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm font-bold text-[var(--text-secondary)]">Low-Latency Mode</span>
                                    <div className="relative">
                                        <input type="checkbox" checked={isLowLatency} onChange={() => setIsLowLatency(v => !v)} className="sr-only" />
                                        <div className={`w-12 h-6 rounded-full transition-colors ${isLowLatency ? 'bg-[var(--accent-primary)]' : 'bg-[var(--bg-tertiary)]'}`}></div>
                                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${isLowLatency ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                    </div>
                                </label>
                                <p className="text-xs text-[var(--text-muted)] mt-1">Faster responses, but may have slightly lower reasoning quality. Good for quick interactions.</p>
                            </div>
                        </div>
                    )}
                    
                    {error && <p className="text-center text-red-400 text-xs mt-3">{error}</p>}
                </footer>
            </div>
        </div>
    );
};

export default VoiceAssistant;