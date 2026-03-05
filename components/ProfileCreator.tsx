import React, { useState } from 'react';
import { Profile } from '../types';
import { PROFILE_CREATION_INTERESTS } from '../constants';
import AvatarGrid from './AvatarGrid';
import CheckIcon from './icons/CheckIcon';

interface ProfileCreatorProps {
    onProfileCreate: (profile: Profile) => void;
    onBack: () => void;
}

const Step: React.FC<{ currentStep: number; stepNumber: number; children: React.ReactNode }> = ({ currentStep, stepNumber, children }) => {
    const offset = stepNumber - currentStep;
    const style: React.CSSProperties = {
        transform: `translateX(${offset * 100}%)`,
        opacity: offset === 0 ? 1 : 0,
        transition: 'transform 0.5s ease-in-out, opacity 0.5s ease-in-out',
        position: 'absolute',
        width: '100%',
        top: 0,
        left: 0,
    };

    return (
        <div style={style} className="flex flex-col items-center justify-center h-full text-center">
            {children}
        </div>
    );
};

const ProfileCreator: React.FC<ProfileCreatorProps> = ({ onProfileCreate, onBack }) => {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [avatar, setAvatar] = useState<string | null>(null);
    const [error, setError] = useState('');

    const handleInterestToggle = (interestKey: string) => {
        setSelectedInterests(prev =>
            prev.includes(interestKey) ? prev.filter(i => i !== interestKey) : [...prev, interestKey]
        );
    };

    const handleNext = () => {
        if (step === 1 && !name.trim()) {
            setError('A name is required to personalize your experience.');
            return;
        }
        if (step === 2 && !avatar) {
            setError('Please select an avatar.');
            return;
        }
        setError('');
        setStep(prev => prev + 1);
    };

    const handleBackStep = () => {
        setError('');
        setStep(prev => prev - 1);
    };

    const handleSubmit = () => {
        if (selectedInterests.length === 0) {
            setError('Please select at least one interest.');
            return;
        }
        setError('');

        const customProfile: Profile = {
            name: name.trim(),
            avatarUrl: avatar!,
            isCustom: true,
            interests: selectedInterests,
            color: '#e50914'
        };
        onProfileCreate(customProfile);
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <button onClick={onBack} className="absolute top-8 left-8 text-slate-400 hover:text-white z-20">&larr; Back to Personas</button>
            <div className="relative h-[60vh] md:h-[70vh]">
                <Step currentStep={step} stepNumber={1}>
                    <h1 className="font-bebas text-4xl md:text-6xl text-white mb-8">First, what should I call you?</h1>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full max-w-md bg-slate-800/50 border-2 border-slate-700 rounded-md py-4 px-5 text-xl text-center text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
                    />
                </Step>

                <Step currentStep={step} stepNumber={2}>
                    <h1 className="font-bebas text-4xl md:text-6xl text-white mb-8">Choose your avatar</h1>
                    <AvatarGrid onSelect={setAvatar} selectedAvatar={avatar} />
                </Step>

                <Step currentStep={step} stepNumber={3}>
                     <h1 className="font-bebas text-4xl md:text-6xl text-white mb-8">What are you interested in?</h1>
                     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full max-w-4xl">
                        {PROFILE_CREATION_INTERESTS.map(({ key, label, icon: Icon }) => {
                            const isSelected = selectedInterests.includes(key);
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => handleInterestToggle(key)}
                                    className={`relative aspect-[4/3] flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 transform hover:scale-105 ${isSelected ? 'bg-white/10 border-white' : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'}`}
                                >
                                    {isSelected && <div className="absolute top-2 right-2 w-6 h-6 bg-[var(--accent-primary)] rounded-full flex items-center justify-center"><CheckIcon /></div>}
                                    <div className="w-10 h-10 md:w-12 md:h-12 text-slate-300"><Icon /></div>
                                    <p className="mt-2 font-semibold text-sm md:text-base text-center">{label}</p>
                                </button>
                            );
                        })}
                     </div>
                </Step>
            </div>

            <div className="mt-8 text-center">
                 {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                <div className="flex items-center justify-center space-x-4">
                    {step > 1 && (
                        <button onClick={handleBackStep} className="px-8 py-3 text-lg font-semibold text-slate-300 bg-slate-800/80 rounded-md hover:bg-slate-700 transition-colors">
                            Back
                        </button>
                    )}
                    {step < 3 ? (
                        <button onClick={handleNext} className="px-8 py-3 text-lg font-bold bg-[var(--accent-primary)] text-white rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105">
                            Continue
                        </button>
                    ) : (
                        <button onClick={handleSubmit} className="px-8 py-3 text-lg font-bold bg-[var(--accent-primary)] text-white rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105">
                            Curate & Start
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileCreator;