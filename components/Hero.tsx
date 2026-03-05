import React, { useEffect, useRef } from 'react';
import { PortfolioItem } from '../types';
import { ABOUT_ME_DATA } from '../constants';
import PlayIcon from './icons/PlayIcon';
import DownloadIcon from './icons/DownloadIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import GithubIcon from './icons/GithubIcon';
import MailIcon from './icons/MailIcon';
import CompassIcon from './icons/CompassIcon';
import Stats from './Stats';
import { useAudio } from '../hooks/useAudio';
import { logEvent } from '../services/analyticsService';

interface HeroProps {
    aboutData: typeof ABOUT_ME_DATA;
    heroItem: PortfolioItem;
    onPlayClick: (item: PortfolioItem) => void;
    persona: string;
    isInitialLoad: boolean;
    isDevMode: boolean;
    currentTheme: string;
    onOpenChartModal: () => void;
    onNavigate: (path: string) => void;
    onStartTour: () => void;
}

const Hero: React.FC<HeroProps> = ({ 
    aboutData, 
    heroItem, 
    onPlayClick, 
    persona, 
    isInitialLoad,
    currentTheme,
    onOpenChartModal,
    onNavigate,
    onStartTour
}) => {
    const vantaRef = useRef(null);
    const { playSound } = useAudio();

    useEffect(() => {
        let vantaEffect: any = null;

        const vantaThemes: Record<string, any> = {
            dark: {
                color: 0xe50914,
                backgroundColor: 0x0,
            },
            light: {
                color: 0x0891b2,
                backgroundColor: 0xf5f5f5,
            },
            cyberpunk: {
                color: 0xff00c1,
                color2: 0x00f0ff,
                backgroundColor: 0x0d0221,
            }
        };

        const timer = setTimeout(() => {
            if (window.VANTA && vantaRef.current) {
                try {
                    const themeConfig = vantaThemes[currentTheme] || vantaThemes.dark;
                    vantaEffect = window.VANTA.GLOBE({
                        el: vantaRef.current,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        size: 0.90,
                        ...themeConfig,
                    });
                } catch (e) {
                    console.error("Vanta.js error: ", e);
                }
            }
        }, 200);

        return () => {
            clearTimeout(timer);
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [currentTheme]);

    if (!heroItem) return null;

    return (
        <section className={`relative w-full overflow-hidden bg-[var(--bg-main)] transition-all duration-1000 ease-in-out flex flex-col ${isInitialLoad ? 'min-h-screen' : 'min-h-[80vh] md:min-h-[95vh]'}`}>
            <div ref={vantaRef} className="absolute inset-0 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-[var(--bg-main)]/30 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-main)]/60 to-transparent z-10"></div>

            <div className="relative z-20 flex-1 flex flex-col justify-center pt-16 md:pt-20 pb-16">
                <div className="container mx-auto px-4 md:px-12">
                    <div className="max-w-2xl text-[var(--text-primary)]">
                        <div className="stagger-reveal">
                            <div style={{ animationDelay: '200ms' }}>
                                <div className="bg-[var(--accent-primary)]/20 border border-[var(--accent-primary)] text-[var(--accent-primary)] text-sm font-semibold px-3 py-1 rounded-full inline-block mb-3">
                                    Top Pick for {persona}
                                </div>
                                <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-shadow-lg">{aboutData.name}</h2>
                                <p className="text-lg md:text-xl font-semibold text-[var(--accent-primary)] mt-1 text-shadow">{aboutData.title}</p>
                                <p className="text-sm md:text-base mt-4 font-light text-[var(--text-secondary)] text-shadow-md max-w-lg">{aboutData.summary[0]}</p>
                                <div className="flex items-center space-x-6 mt-6">
                                    <a 
                                      href={aboutData.links.linkedin} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      aria-label="LinkedIn" 
                                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-transform hover:scale-110"
                                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'LinkedIn', location: 'Hero' })}
                                    >
                                        <LinkedinIcon />
                                    </a>
                                    <a 
                                      href={aboutData.links.github} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      aria-label="GitHub" 
                                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-transform hover:scale-110"
                                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'GitHub', location: 'Hero' })}
                                    >
                                        <GithubIcon />
                                    </a>
                                    <a 
                                      href={aboutData.links.email} 
                                      aria-label="Email" 
                                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-transform hover:scale-110"
                                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'Email', location: 'Hero' })}
                                    >
                                        <MailIcon />
                                    </a>
                                </div>
                            </div>

                            <div style={{ animationDelay: '400ms' }}>
                                <div className="flex flex-wrap items-center gap-4 mt-8">
                                    <button 
                                        onClick={onStartTour}
                                        onMouseEnter={() => playSound('hover-sound')}
                                        className="flex items-center justify-center px-6 py-3 bg-[var(--accent-primary)] text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105"
                                    >
                                        <CompassIcon className="w-5 h-5 mr-2" />
                                        <span>Start Guided Tour</span>
                                    </button>
                                    <button 
                                        onClick={() => {
                                            playSound('resume-download-sound');
                                            onNavigate('#/resume');
                                        }}
                                        onMouseEnter={() => playSound('hover-sound')}
                                        className="flex items-center justify-center px-6 py-3 bg-[var(--text-muted)]/70 text-white font-bold rounded-md hover:bg-[var(--text-muted)]/90 transition-transform hover:scale-105"
                                    >
                                        <DownloadIcon />
                                        <span>View Resume</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Stats onOpenChartModal={onOpenChartModal} />
        </section>
    );
};

export default Hero;