import React, { useState } from 'react';
import { GUEST_PROFILE } from '../constants';
import { Profile } from '../types';
import { useAudio } from '../hooks/useAudio';
import ProfileCreator from './ProfileCreator';
import PlusIcon from './icons/PlusIcon';

interface ProfileSelectionProps {
  onProfileSelect: (profile: Profile) => void;
  allProfiles: Profile[];
}

const ProfileSelection: React.FC<ProfileSelectionProps> = ({ onProfileSelect, allProfiles }) => {
  const { playSound } = useAudio();
  const [isCreating, setIsCreating] = useState(false);

  const backgroundVideoUrl = 'https://cdn.pixabay.com/video/2023/07/19/173950-846904193_large.mp4';

  const profilesToDisplay = allProfiles.filter(p => p.name !== GUEST_PROFILE.name);

  if (isCreating) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4 overflow-hidden relative">
            <video
                src={backgroundVideoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-transparent to-black" />
            <div className="relative z-10 w-full max-w-4xl">
                <ProfileCreator 
                    onProfileCreate={onProfileSelect}
                    onBack={() => setIsCreating(false)}
                />
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4 animate-fade-in overflow-hidden relative">
      <video
        src={backgroundVideoUrl}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-transparent to-black" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl md:text-5xl font-black mb-4 transition-all duration-300 text-shadow-lg">
          Who's Watching?
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl text-shadow">
          Choose a persona so my AI can curate the most relevant highlights for you.
        </p>
        <div className="flex flex-wrap justify-center items-start gap-4 md:gap-8">
          {profilesToDisplay.map((profile) => {
            const handleSelect = () => onProfileSelect(profile);
            const handleKeyDown = (e: React.KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect();
                }
            };

            return (
              <div
                key={profile.name}
                onClick={handleSelect}
                onKeyDown={handleKeyDown}
                onMouseEnter={() => playSound('hover-sound')}
                className="group flex flex-col items-center transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-white rounded-lg cursor-pointer hover:scale-110"
                role="button"
                tabIndex={0}
                aria-label={`Select ${profile.name} profile`}
                style={{ '--profile-glow-color': profile.color || 'transparent' } as React.CSSProperties}
              >
                <div className="relative profile-card-sheen w-24 h-24 md:w-36 md:h-36 rounded-md overflow-hidden transition-all duration-300 border-4 border-transparent group-hover:border-white shadow-lg group-hover:shadow-[0_0_25px_-5px_var(--profile-glow-color)]">
                  <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                </div>
                <span className="mt-4 text-md md:text-lg font-semibold transition-colors duration-300 text-slate-400 group-hover:text-white">
                  {profile.name}
                </span>
              </div>
            )
          })}

          <div
            key="add-profile"
            onClick={() => {
              playSound('click-sound');
              setIsCreating(true);
            }}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playSound('click-sound');
                setIsCreating(true);
              }
            }}
            onMouseEnter={() => playSound('hover-sound')}
            className="group flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-110 focus:outline-none"
            role="button"
            tabIndex={0}
            aria-label="Add a new profile"
          >
            <div
              className="relative w-24 h-24 md:w-36 md:h-36 rounded-md bg-black/30 backdrop-blur-sm
                         flex items-center justify-center
                         border-2 border-dashed border-slate-700
                         transition-all duration-300
                         group-hover:border-solid group-hover:border-white group-hover:bg-white/10
                         group-focus:border-solid group-focus:border-white group-focus:bg-white/10"
            >
              <PlusIcon className="w-10 h-10 md:w-12 md:h-12 text-slate-500 group-hover:text-white group-focus:text-white transition-all duration-300 group-hover:rotate-90 group-focus:rotate-90" />
            </div>
            <span className="mt-4 text-md md:text-lg font-semibold text-slate-400 group-hover:text-white group-focus:text-white transition-colors duration-300">
              Add Profile
            </span>
          </div>
        </div>
        
        <div className="mt-16">
          <button 
            onClick={() => onProfileSelect(GUEST_PROFILE)}
            onMouseEnter={() => playSound('hover-sound')}
            className="px-6 py-2 border border-slate-600 text-slate-400 hover:text-white hover:border-white transition-colors"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSelection;