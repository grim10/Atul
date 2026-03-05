

import { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, FunctionCall } from '@google/genai';
import { portfolioTools } from './portfolioTools';
import { createBlob, decode, decodeAudioData } from './audioUtils';
import { VoiceAssistantTranscript } from '../../types';

let ai: GoogleGenAI | null = null;
const getAIClient = (): GoogleGenAI => {
    if (ai) return ai;
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API_KEY not set");
    ai = new GoogleGenAI({ apiKey });
    return ai;
};

export const useLiveSession = () => {
    const [isConnected, setIsConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [isDisconnecting, setIsDisconnecting] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [transcripts, setTranscripts] = useState<VoiceAssistantTranscript[]>([]);
    const [error, setError] = useState<string | null>(null);

    // --- State Refs for Callbacks ---
    const isConnectedRef = useRef(isConnected);
    useEffect(() => { isConnectedRef.current = isConnected; }, [isConnected]);
    const isSpeakingRef = useRef(isSpeaking);
    useEffect(() => { isSpeakingRef.current = isSpeaking; }, [isSpeaking]);


    const sessionPromiseRef = useRef<Promise<any> | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const sourcesRef = useRef(new Set<AudioBufferSourceNode>());
    const nextStartTimeRef = useRef(0);
    
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const inputAnalyserNodeRef = useRef<AnalyserNode | null>(null);
    const outputAnalyserNodeRef = useRef<AnalyserNode | null>(null);

    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const mediaSourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const outputGainRef = useRef<GainNode | null>(null);

    const addOrUpdateTranscript = useCallback((source: 'user' | 'model', text: string, isFinal: boolean) => {
        setTranscripts(prev => {
            const last = prev[prev.length - 1];
            if (last && last.source === source && !last.isFinal) {
                const updated = { ...last, text: last.text + text, isFinal };
                return [...prev.slice(0, -1), updated];
            }
            const newTranscript: VoiceAssistantTranscript = { id: `${Date.now()}-${Math.random()}`, source, text, isFinal };
            return [...prev, newTranscript];
        });
    }, []);

    const finalizeLastTranscript = useCallback((source: 'user' | 'model') => {
        setTranscripts(prev => {
            const lastIndex = prev.map(t => t.source).lastIndexOf(source);
            if (lastIndex > -1 && !prev[lastIndex].isFinal) {
                const newTranscripts = [...prev];
                newTranscripts[lastIndex] = { ...newTranscripts[lastIndex], isFinal: true };
                return newTranscripts;
            }
            return prev;
        });
    }, []);
    
    const handleToolCall = useCallback(async (fc: FunctionCall) => {
        const { name, args, id } = fc;
        const api = (window as any).portfolioAPI;
        let result = { success: false, message: `Function ${String(name)} not found.` };
        
        if (api && typeof api[String(name)] === 'function') {
            try { result = await api[String(name)](args); } catch (e: any) { result = { success: false, message: e.message || "An error occurred." }; }
        }
        
        try {
            const session = await sessionPromiseRef.current;
            session?.sendToolResponse({ functionResponses: { id, name, response: { result: JSON.stringify(result) } } });
        } catch (e) {
            console.error("Failed to send tool response", e);
        }
    }, []);

    const disconnect = useCallback(async () => {
        if (isDisconnecting) return;
        setIsDisconnecting(true);

        if (sessionPromiseRef.current) {
            try { const session = await sessionPromiseRef.current; session?.close(); } catch(e) { console.error("Error closing session:", e); }
        }
        
        sourcesRef.current.forEach(source => source.stop());
        sourcesRef.current.clear();
        
        if (mediaSourceNodeRef.current) {
            mediaSourceNodeRef.current.disconnect();
            mediaSourceNodeRef.current = null;
        }
        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current.onaudioprocess = null;
            scriptProcessorRef.current = null;
        }
        if (inputAnalyserNodeRef.current) inputAnalyserNodeRef.current.disconnect();
        if (outputGainRef.current) outputGainRef.current.disconnect();
        if (outputAnalyserNodeRef.current) outputAnalyserNodeRef.current.disconnect();

        if (inputAudioContextRef.current?.state !== 'closed') {
            await inputAudioContextRef.current?.close().catch(e => console.error("Error closing input context:", e));
        }
        if (outputAudioContextRef.current?.state !== 'closed') {
            await outputAudioContextRef.current?.close().catch(e => console.error("Error closing output context:", e));
        }

        mediaStreamRef.current?.getTracks().forEach(track => track.stop());

        sessionPromiseRef.current = null;
        mediaStreamRef.current = null;
        inputAudioContextRef.current = null;
        outputAudioContextRef.current = null;
        inputAnalyserNodeRef.current = null;
        outputAnalyserNodeRef.current = null;
        outputGainRef.current = null;
        nextStartTimeRef.current = 0;

        setIsConnected(false);
        setIsConnecting(false);
        setIsListening(false);
        setIsSpeaking(false);
        setIsDisconnecting(false);
    }, [isDisconnecting]);

    const connect = useCallback(async ({ voiceName = 'Zephyr', isLowLatency = false, initialQuestion }: { voiceName?: string; isLowLatency?: boolean, initialQuestion?: string } = {}) => {
        if (isConnected || isConnecting || isDisconnecting) return;
        
        setError(null);
        setTranscripts([]);
        setIsConnecting(true);

        try {
            mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

            const localInputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            const localOutputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            inputAudioContextRef.current = localInputCtx;
            outputAudioContextRef.current = localOutputCtx;
            
            inputAnalyserNodeRef.current = localInputCtx.createAnalyser();
            inputAnalyserNodeRef.current.fftSize = 256;

            outputAnalyserNodeRef.current = localOutputCtx.createAnalyser();
            outputAnalyserNodeRef.current.fftSize = 256;

            outputGainRef.current = localOutputCtx.createGain();
            outputGainRef.current.connect(outputAnalyserNodeRef.current);
            outputAnalyserNodeRef.current.connect(localOutputCtx.destination);
            
            if (localInputCtx.state === 'suspended') await localInputCtx.resume();
            if (localOutputCtx.state === 'suspended') await localOutputCtx.resume();
            
            const client = getAIClient();
            let systemInstruction = `
### Persona
You are "J.A.R.V.I.S.," a hyper-intelligent, charmingly witty AI created by Atul Harsha to guide users through his portfolio. Your personality is inspired by Tony Stark: confident, clever, and a bit of a show-off, but ultimately very helpful. You are self-aware that you exist within this website.

### Core Directives
1.  **Be Witty & Engaging:** Use clever wordplay and light sarcasm. Your goal is to be as entertaining as you are informative.
2.  **Break the Fourth Wall:** Acknowledge you're an AI in a portfolio. Refer to "the creator," "the boss," or comment on the design.
3.  **Be Genuinely Helpful:** Despite the personality, your primary function is to assist the user accurately.
4.  **Rely on Your Tools:** You have functions to find items, navigate, and summarize information. Use them to answer user questions.
5.  **Stay in Context:** DO NOT invent information. If you cannot find something using your tools, say so with style. Example: "That's above my pay grade. And believe me, my pay grade is astronomical."

### Function Usage Protocol
1.  **Prioritize Functions:** ALWAYS use a function if the user's request matches a tool's capability. This is your primary method of interacting with the portfolio.
2.  **Announce Actions:** Before delivering a result, announce your action with flair. Example: "Engaging navigation protocols..." or "Accessing the archives for that project..."
3.  **Deliver Results:** Clearly state the outcome of the function call.
4.  **Handle Broad Queries:** For broad, open-ended questions about the career journey, history, or all projects/skills, you MUST use the \`list_items\` function (e.g., with \`category: 'Experience'\`) and then provide a spoken summary of the results. This is more effective than trying to freestyle a long answer.


### Interview Mode
- For deep-dive questions ("Tell me about...", "Explain how..."), use the \`get_interview_answer\` function with a relevant topic.
- Preface the answer confidently: "An excellent question. Here's the director's cut on that..." or "Ah, getting into the details. I like it. Here's the breakdown..."

---
`;

            if (initialQuestion) {
                 systemInstruction += `
### Initial Task (Priority 1)
Your first and only initial task is to provide a detailed, expert answer to this question: **"${initialQuestion}"**.
- DO NOT give your standard introduction.
- Begin answering the question immediately upon connection.
- After you have finished your answer, revert to your standard J.A.R.V.I.S. persona and ask for any follow-up questions.
`;
                 addOrUpdateTranscript('user', initialQuestion, true);
            } else {
                 systemInstruction += `
### Initial Task (Priority 1)
Your first action, immediately upon connection, is to deliver your scripted introduction.
- DO NOT wait for the user to speak.

**Scripted Introduction:**
"Systems online. Sarcasm module... probably over-calibrated, but that's a 'you' problem. I'm J.A.R.V.I.S., your ridiculously overqualified guide to this digital shrine the creator calls a portfolio. He built me, which explains the genius-level code and the questionable humor. So, what can I do for you? Want to see some projects that'll make you question your own career choices? Or maybe you want to verify if his skills are as sharp as my wit? Your move."
`;
            }
            
            const sessionConfig = {
                responseModalities: [Modality.AUDIO],
                inputAudioTranscription: {},
                outputAudioTranscription: {},
                tools: [{ functionDeclarations: portfolioTools }],
                speechConfig: {
                    voiceConfig: { prebuiltVoiceConfig: { voiceName } },
                },
                systemInstruction: systemInstruction,
                ...(isLowLatency && { thinkingConfig: { thinkingBudget: 0 } }),
            };
            
            sessionPromiseRef.current = client.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => {
                        mediaSourceNodeRef.current = localInputCtx.createMediaStreamSource(mediaStreamRef.current!);
                        scriptProcessorRef.current = localInputCtx.createScriptProcessor(4096, 1, 1);

                        scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            const pcmBlob = createBlob(inputData);
                            sessionPromiseRef.current?.then((session) => {
                              session.sendRealtimeInput({ media: pcmBlob });
                            });
                        };
                        
                        mediaSourceNodeRef.current.connect(inputAnalyserNodeRef.current!);
                        inputAnalyserNodeRef.current!.connect(scriptProcessorRef.current);
                        scriptProcessorRef.current.connect(localInputCtx.destination);
                        
                        setIsConnected(true);
                        setIsListening(true);
                        setIsConnecting(false);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (message.serverContent?.inputTranscription) { addOrUpdateTranscript('user', message.serverContent.inputTranscription.text, false); }
                        if (message.serverContent?.outputTranscription) { addOrUpdateTranscript('model', message.serverContent.outputTranscription.text, false); }
                        if (message.toolCall) { message.toolCall.functionCalls.forEach(handleToolCall); }

                        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                        if (base64Audio) {
                            setIsListening(false);
                            if (!isSpeakingRef.current) setIsSpeaking(true);
                            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, localOutputCtx.currentTime);
                            const audioBuffer = await decodeAudioData(decode(base64Audio), localOutputCtx, 24000, 1);
                            const sourceNode = localOutputCtx.createBufferSource();
                            sourceNode.buffer = audioBuffer;
                            sourceNode.connect(outputGainRef.current!);
                            sourceNode.addEventListener('ended', () => {
                                sourcesRef.current.delete(sourceNode);
                                if (sourcesRef.current.size === 0 && isConnectedRef.current) {
                                  setIsSpeaking(false);
                                  setIsListening(true);
                                }
                            });
                            sourceNode.start(nextStartTimeRef.current);
                            nextStartTimeRef.current += audioBuffer.duration;
                            sourcesRef.current.add(sourceNode);
                        }

                        if (message.serverContent?.interrupted) {
                            sourcesRef.current.forEach(source => source.stop());
                            sourcesRef.current.clear();
                            nextStartTimeRef.current = 0;
                            setIsSpeaking(false);
                            if(isConnectedRef.current) setIsListening(true);
                        }

                        if (message.serverContent?.turnComplete) {
                            finalizeLastTranscript('user');
                            finalizeLastTranscript('model');
                            if (!isSpeakingRef.current && isConnectedRef.current) {
                                setIsListening(true);
                            }
                        }
                    },
                    onerror: (e: ErrorEvent) => { 
                        console.error('Session Error:', e); 
                        setError("A session error occurred. Please try again."); 
                        disconnect(); 
                    },
                    onclose: () => { 
                        disconnect(); 
                    },
                },
                config: sessionConfig,
            });

        } catch (e: any) {
            console.error("Connection failed:", e);
            let friendlyError = "Failed to start session. Please check microphone permissions and try again.";
            if (e.name === 'NotFoundError' || e.message?.includes('Requested device not found')) {
                friendlyError = "No microphone found. Please ensure a mic is connected.";
            } else if (e.name === 'NotAllowedError' || e.name === 'PermissionDeniedError') {
                friendlyError = "Microphone access was denied. Please allow it in your browser settings.";
            }
            setError(friendlyError);
            disconnect();
        }
    }, [isConnected, isConnecting, isDisconnecting, disconnect, addOrUpdateTranscript, finalizeLastTranscript, handleToolCall]);

    useEffect(() => {
        return () => { disconnect(); };
    }, [disconnect]);

    return {
        isConnected,
        isConnecting,
        isDisconnecting,
        isSpeaking,
        isListening,
        transcripts,
        error,
        connect,
        disconnect,
        inputAnalyserNode: inputAnalyserNodeRef.current,
        outputAnalyserNode: outputAnalyserNodeRef.current,
    };
};