import React, { useRef } from 'react';
import LinkedinIcon from './icons/LinkedinIcon';
import GithubIcon from './icons/GithubIcon';
import MailIcon from './icons/MailIcon';
import { logEvent } from '../services/analyticsService';

interface FooterProps {
    onLongPress: () => void;
}

const Footer: React.FC<FooterProps> = ({ onLongPress }) => {
    const pressTimer = useRef<number | null>(null);

    const handleMouseDown = () => {
        pressTimer.current = window.setTimeout(() => {
            onLongPress();
        }, 2000); // 2-second long press
    };

    const handleMouseUp = () => {
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
            pressTimer.current = null;
        }
    };
    
    return (
        <footer 
            className="py-8 mt-12 border-t border-slate-800/50 cursor-help"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            title="Hint: Press and hold, or press 'T' to cycle theme"
        >
            <div className="container mx-auto px-4 md:px-12 text-center text-[var(--text-muted)]">
                <p className="text-lg font-bold text-[var(--text-primary)] mb-4">Atul Harsha</p>
                <div className="flex justify-center space-x-6 mb-6">
                    <a 
                      href="https://www.linkedin.com/in/atul-harsha-863a6238/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      aria-label="LinkedIn" 
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'LinkedIn', location: 'Footer' })}
                    >
                        <LinkedinIcon />
                    </a>
                    <a 
                      href="https://github.com/grim10/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      aria-label="GitHub" 
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'GitHub', location: 'Footer' })}
                    >
                        <GithubIcon />
                    </a>
                    <a 
                      href="mailto:atul.harsha@gmail.com" 
                      aria-label="Email" 
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      onClick={() => logEvent('CLICK_SOCIAL', { platform: 'Email', location: 'Footer' })}
                    >
                        <MailIcon />
                    </a>
                </div>
                <p className="text-xs">&copy; {new Date().getFullYear()} Atul Harsha. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;