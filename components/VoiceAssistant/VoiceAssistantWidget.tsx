import React from 'react';
import MicrophoneIcon from '../icons/MicrophoneIcon';

interface VoiceAssistantWidgetProps {
    onOpen: () => void;
}

const VoiceAssistantWidget: React.FC<VoiceAssistantWidgetProps> = ({ onOpen }) => {
    return (
        <button
            onClick={onOpen}
            className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg transform transition-all hover:scale-110 z-40 animate-pulse-glow"
            aria-label="Open AI Voice Assistant"
            title="Open Voice Assistant (Cmd/Ctrl + J)"
        >
            <MicrophoneIcon className="w-8 h-8" />
        </button>
    );
};

export default VoiceAssistantWidget;