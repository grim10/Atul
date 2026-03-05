

import React from 'react';
import { Profile } from '../types';

interface ForYouPanelProps {
    currentProfile: Profile | null;
    allProfiles: Profile[];
    onProfileChange: (profile: Profile) => void;
    onSignOut: () => void;
    onClose: () => void;
}

const ForYouPanel: React.FC<ForYouPanelProps> = (props) => {
    const {
        currentProfile,
        allProfiles,
        onProfileChange,
        onSignOut,
        onClose,
    } = props;

    const otherProfiles = allProfiles.filter(p => p.name !== currentProfile?.name);

    return (
        <div
            id="for-you-panel"
            className="absolute top-full right-0 mt-3 w-72 bg-[var(--translucent-bg)] backdrop-blur-lg border border-[var(--border-primary)] rounded-md shadow-2xl z-50 animate-fade-in-subtle overflow-hidden"
        >
            <div className="p-4 border-b border-[var(--border-primary)]">
                <h3 className="font-bold text-lg text-[var(--text-primary)]">Viewing as {currentProfile?.name}</h3>
            </div>

            <div className="p-4">
                <h4 className="font-semibold text-sm text-[var(--accent-primary)] mb-2">Switch Profile</h4>
                 <ul className="text-sm text-[var(--text-primary)]">
                    {otherProfiles.map(p => (
                        <li key={p.name}>
                            <button onClick={() => { onProfileChange(p); onClose(); }} className="w-full flex items-center space-x-3 p-2 text-left rounded hover:bg-[var(--bg-tertiary)] transition-colors">
                                <img src={p.avatarUrl} alt={p.name} className="w-8 h-8 rounded-md" />
                                <span>{p.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="p-3 bg-[var(--bg-main)]/50">
                <button onClick={onSignOut} className="w-full text-center text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline">
                    Sign Out & Reset
                </button>
            </div>
        </div>
    );
};

export default ForYouPanel;