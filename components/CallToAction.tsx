import React from 'react';
import { useInView } from '../hooks/useInView';
import LetsTalkIcon from './icons/LetsTalkIcon';
import MailIcon from './icons/MailIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import { useMouseGlow } from '../hooks/useMouseGlow';
import { useAudio } from '../hooks/useAudio';
import { ABOUT_ME_DATA } from '../constants';

interface CallToActionProps {
    onNavigate: (path: string) => void;
}

const CallToAction: React.FC<CallToActionProps> = ({ onNavigate }) => {
    const sectionRef = useMouseGlow<HTMLDivElement>();
    const isInView = useInView(sectionRef, { threshold: 0.3 });
    const { playSound } = useAudio();

    const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavigate('#/hire-me');
    };

    return (
        <section 
            ref={sectionRef}
            className={`group relative py-20 md:py-28 overflow-hidden transition-all duration-700 ease-out ${isInView ? 'opacity-100' : 'opacity-0'}`}
        >
            {/* Mouse-tracking Glow Effect */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), var(--accent-glow), transparent 50%)',
                }}
            />
            {/* Animated grid background */}
            <div className="absolute inset-0 bg-grid-[var(--accent-primary)]/10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] pointer-events-none" />


            <div className="container mx-auto px-4 md:px-12 relative z-10 text-center">
                <h2 className="font-bebas text-4xl md:text-5xl font-black text-[var(--text-primary)] text-shadow-lg tracking-wider">Let's build the future together.</h2>
                <p className="mt-4 text-lg text-[var(--text-secondary)]/90 max-w-3xl mx-auto text-shadow">
                    Have an ambitious project, a challenging role, or an idea that could change the game? I'm always open to new opportunities and collaborations. Let's start the conversation.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#/hire-me"
                        onClick={handleCTAClick}
                        onMouseEnter={() => playSound('hover-sound')}
                        className="main-cta-button inline-flex items-center justify-center px-8 py-4 font-bold rounded-lg shadow-lg transition-all transform animate-subtle-pulse hover:scale-105"
                    >
                        <LetsTalkIcon className="icon w-6 h-6 mr-3" />
                        <span className="text-lg">Schedule a Call</span>
                    </a>

                    <div className="flex items-center gap-4">
                         <a
                            href={ABOUT_ME_DATA.links.email}
                            onMouseEnter={() => playSound('hover-sound')}
                            className="inline-flex items-center justify-center h-14 px-6 font-semibold border-2 border-[var(--border-primary)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] transition-all"
                            aria-label="Email me"
                        >
                            <MailIcon />
                            <span className="ml-2 hidden sm:inline">Email</span>
                        </a>
                        <a
                            href={ABOUT_ME_DATA.links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => playSound('hover-sound')}
                            className="inline-flex items-center justify-center h-14 px-6 font-semibold border-2 border-[var(--border-primary)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] transition-all"
                            aria-label="Connect on LinkedIn"
                        >
                            <LinkedinIcon />
                            <span className="ml-2 hidden sm:inline">LinkedIn</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;