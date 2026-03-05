import React, { useState, useEffect } from 'react';

interface AvatarGridProps {
  onSelect: (avatarUrl: string) => void;
  selectedAvatar: string | null;
}

const generateRandomSeed = () => Math.random().toString(36).substring(7);

const generateAvatars = (count: number): string[] => {
    return Array.from({ length: count }, () => 
        `https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${generateRandomSeed()}&radius=6&backgroundColor=b91c1c,0891b2,059669,be123c,4b5563,4f46e5`
    );
};

const AvatarGrid: React.FC<AvatarGridProps> = ({ onSelect, selectedAvatar }) => {
    const [avatars, setAvatars] = useState<string[]>([]);

    useEffect(() => {
        setAvatars(generateAvatars(12));
    }, []);

    const handleShuffle = (e: React.MouseEvent) => {
        e.preventDefault();
        setAvatars(generateAvatars(12));
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div className="grid grid-cols-4 gap-4">
                {avatars.map((url, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => onSelect(url)}
                        className={`aspect-square rounded-lg overflow-hidden border-4 transition-all duration-200 ease-in-out transform hover:scale-110 ${selectedAvatar === url ? 'border-white scale-110' : 'border-transparent'}`}
                    >
                        <img src={url} alt={`Avatar option ${index + 1}`} className="w-full h-full" />
                    </button>
                ))}
            </div>
            <div className="text-center mt-6">
                 <button type="button" onClick={handleShuffle} className="px-5 py-2 text-sm font-semibold text-slate-300 bg-slate-800/80 rounded-full hover:bg-slate-700 transition-colors">
                    Shuffle Avatars
                </button>
            </div>
        </div>
    );
};

export default AvatarGrid;