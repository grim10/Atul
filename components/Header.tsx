

// Implementing the full content for the Header component.
import React, { useState, useEffect, useRef } from 'react';
import { Profile, PortfolioItem } from '../types';
import MuteIcon from './icons/MuteIcon';
import UnmuteIcon from './icons/UnmuteIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';
import SearchIcon from './icons/SearchIcon';
import SparklesIcon from './icons/SparklesIcon';
import ForYouPanel from './ForYouPanel';
import { useAudio } from '../hooks/useAudio';
import { summarizeSearchResults } from '../services/geminiService';

interface HeaderProps {
    mainProfile: Profile;
    currentProfile: Profile | null;
    allProfiles: Profile[];
    onProfileChange: (profile: Profile) => void;
    isMuted: boolean;
    onToggleMute: () => void;
    currentRoute: string;
    onNavigate: (path: string) => void;
    savedItemCount: number;
    onSignOut: () => void;
    isSearchOpen: boolean;
    setIsSearchOpen: (isOpen: boolean) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    searchResults: PortfolioItem[];
    onSearchResultClick: (item: PortfolioItem) => void;
}

const NAV_LINKS = [
    { href: '#/', label: 'Home', shortcut: '1' },
    { href: '#/experience', label: 'Experience', shortcut: '2' },
    { href: '#/projects', label: 'Projects', shortcut: '3' },
    { href: '#/skills', label: 'Skills', shortcut: '4' },
    { href: '#/mylist', label: 'My List', shortcut: '5' },
    { href: '#/hire-me', label: 'Hire Me', shortcut: '6' },
];

const Header: React.FC<HeaderProps> = (props) => {
    const { mainProfile, currentProfile, allProfiles, onProfileChange, isMuted, onToggleMute, currentRoute, onNavigate, savedItemCount, onSignOut, isSearchOpen, setIsSearchOpen, searchQuery, onSearchChange, searchResults, onSearchResultClick } = props;

    const [isScrolled, setIsScrolled] = useState(false);
    const [isForYouPanelOpen, setIsForYouPanelOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { playSound } = useAudio();
    
    const forYouPanelRef = useRef<HTMLDivElement>(null);
    const searchContainerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    const [summary, setSummary] = useState<{ isLoading: boolean; text: string | null; error: string | null; }>({ isLoading: false, text: null, error: null });

    const visibleNavLinks = NAV_LINKS.filter(link => link.href !== '#/mylist' || savedItemCount > 0);

    useEffect(() => {
        if (isMenuOpen || isSearchOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [isMenuOpen, isSearchOpen]);

    // Effect to focus search input when it opens
    useEffect(() => {
        if (isSearchOpen) {
            searchInputRef.current?.focus();
        } else {
            // Reset summary when search is closed
            setSummary({ isLoading: false, text: null, error: null });
        }
    }, [isSearchOpen]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        const handleClickOutside = (event: MouseEvent) => {
            if (forYouPanelRef.current && !forYouPanelRef.current.contains(event.target as Node)) {
                const triggerButton = document.getElementById('for-you-trigger');
                if (triggerButton && !triggerButton.contains(event.target as Node)) {
                    setIsForYouPanelOpen(false);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const closeSearch = () => {
        setIsSearchOpen(false);
        onSearchChange('');
    };

    const handleLogoInteraction = () => {
        onNavigate('#/');
        setIsMenuOpen(false);
    };

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        onNavigate(href);
        if (isMenuOpen) {
            setIsMenuOpen(false);
        }
    };

    const handleResultClick = (item: PortfolioItem) => {
        onSearchResultClick(item);
        closeSearch();
    };

    const handleSummarize = async () => {
        if (summary.isLoading || searchResults.length === 0) return;
        setSummary({ isLoading: true, text: null, error: null });
        try {
            const summaryText = await summarizeSearchResults(searchQuery, searchResults);
            setSummary({ isLoading: false, text: summaryText, error: null });
        } catch (error) {
            console.error("Failed to generate search summary:", error);
            setSummary({ isLoading: false, text: null, error: "Could not generate AI summary." });
        }
    };

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${isScrolled || isSearchOpen ? 'bg-[var(--translucent-bg)] backdrop-blur-lg' : 'bg-transparent'}`}>
                <div className="container mx-auto px-4 md:px-12 flex items-center justify-between h-16 md:h-20">
                    <div className="flex items-center space-x-8">
                        <button onClick={handleLogoInteraction} onMouseEnter={() => playSound('hover-sound')} aria-label="Go to home page">
                            <h1 className="font-bebas text-3xl md:text-4xl font-black text-[var(--accent-primary)] tracking-widest uppercase" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>Atul Harsha</h1>
                        </button>
                        <nav className="hidden lg:block">
                            <ul className="flex items-center space-x-4">
                                {visibleNavLinks.map(link => (
                                    <li key={link.href}>
                                        <a 
                                            href={link.href}
                                            onClick={(e) => handleNavClick(e, link.href)}
                                            onMouseEnter={() => playSound('hover-sound')}
                                            title={`Navigate to ${link.label} (Press ${link.shortcut})`}
                                            className={
                                                link.href === '#/hire-me'
                                                ? `text-sm font-bold bg-[var(--accent-primary)] text-white px-4 py-2 rounded-md transition-transform hover:scale-105 hover:bg-[var(--accent-secondary)] ${currentRoute === link.href ? 'ring-2 ring-offset-2 ring-offset-[var(--bg-main)] ring-white' : ''}`
                                                : `text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ${currentRoute === link.href ? 'nav-active' : ''}`
                                            }
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4 md:space-x-6">
                         <button onClick={() => setIsSearchOpen(true)} className="text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="Open search" title="Search (Cmd/Ctrl + K)">
                            <SearchIcon />
                         </button>
                         <button onClick={onToggleMute} onMouseEnter={() => playSound('hover-sound')} className="text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors" aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}>
                            {isMuted ? <MuteIcon /> : <UnmuteIcon />}
                        </button>
                        
                        <div ref={forYouPanelRef} className="relative">
                            <button
                                id="for-you-trigger"
                                onClick={() => setIsForYouPanelOpen(p => !p)}
                                onMouseEnter={() => playSound('hover-sound')}
                                className="flex items-center space-x-2 p-1 pr-2 rounded-full hover:bg-[var(--bg-tertiary)] transition-colors"
                                aria-haspopup="true"
                                aria-expanded={isForYouPanelOpen}
                                aria-controls="for-you-panel"
                            >
                                <img src={currentProfile?.avatarUrl || mainProfile.avatarUrl} alt={currentProfile?.name} className="w-8 h-8 rounded-full" />
                                <span className="text-sm font-semibold hidden sm:inline text-[var(--text-secondary)]">{currentProfile?.name}</span>
                                <span className={`transition-transform duration-300 text-[var(--text-secondary)] ${isForYouPanelOpen ? 'rotate-180' : 'rotate-0'}`}><ChevronDownIcon /></span>
                            </button>
                            {isForYouPanelOpen && (
                                <ForYouPanel
                                    currentProfile={currentProfile}
                                    allProfiles={allProfiles}
                                    onProfileChange={onProfileChange}
                                    onSignOut={onSignOut}
                                    onClose={() => setIsForYouPanelOpen(false)}
                                />
                            )}
                        </div>
                        
                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setIsMenuOpen(true)}
                            className="lg:hidden text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                            aria-label="Open menu"
                            aria-haspopup="true"
                            aria-expanded={isMenuOpen}
                        >
                            <MenuIcon />
                        </button>
                    </div>
                </div>
            </header>
            
            {/* Search Overlay */}
            {isSearchOpen && (
                <div
                    ref={searchContainerRef}
                    className="fixed inset-0 bg-[var(--bg-main)]/50 backdrop-blur-xl z-50 animate-search-in"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="search-label"
                >
                    <div className="container mx-auto px-4 md:px-12 h-full flex flex-col justify-center items-center max-w-4xl">
                        <div className="w-full relative">
                            <label htmlFor="search-input" id="search-label" className="sr-only">Search Portfolio</label>
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-muted)]">
                                <SearchIcon />
                            </div>
                            <input
                                ref={searchInputRef}
                                id="search-input"
                                type="text"
                                placeholder="Search for projects, skills, technologies..."
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-full py-4 pl-12 pr-14 text-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-shadow"
                            />
                             <button onClick={closeSearch} className="absolute inset-y-0 right-0 pr-4 flex items-center text-[var(--text-muted)] hover:text-[var(--text-primary)]" aria-label="Close search">
                                <CloseIcon />
                            </button>
                        </div>
                        
                        {searchQuery && (
                            <div className="w-full flex flex-col">
                                {/* AI Summary Section */}
                                <div className="w-full my-4 text-sm text-[var(--text-muted)]">
                                    {searchResults.length > 0 && !summary.text && !summary.isLoading && (
                                        <div className="flex justify-center">
                                            <button onClick={handleSummarize} className="flex items-center space-x-2 px-4 py-2 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full hover:bg-[var(--accent-primary)]/40 transition-colors">
                                                <SparklesIcon className="w-4 h-4" />
                                                <span>Summarize with AI</span>
                                            </button>
                                        </div>
                                    )}
                                    {summary.isLoading && (
                                        <div className="flex items-center space-x-2 px-4 animate-fade-in-subtle">
                                            <SparklesIcon className="w-4 h-4 text-[var(--accent-primary)] animate-pulse" />
                                            <span className="italic">J.A.R.V.I.S. is summarizing results...</span>
                                        </div>
                                    )}
                                    {summary.text && !summary.isLoading && (
                                        <div className="flex items-start space-x-3 p-3 bg-[var(--bg-tertiary)]/50 rounded-lg border border-[var(--border-secondary)] animate-fade-in-subtle">
                                            <SparklesIcon className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0" />
                                            <div
                                                className="prose prose-sm max-w-none"
                                                dangerouslySetInnerHTML={{
                                                    __html: window.marked.parse(summary.text)
                                                }}
                                            />
                                        </div>
                                    )}
                                    {summary.error && (
                                        <p className="text-red-400 px-4">{summary.error}</p>
                                    )}
                                </div>

                                {/* Search Results Section */}
                                <div className="w-full bg-[var(--bg-tertiary)]/50 rounded-lg border border-[var(--border-secondary)] max-h-[50vh] overflow-y-auto carousel-scrollbar">
                                    {searchResults.length > 0 ? (
                                        <ul className="p-2">
                                            {searchResults.map(item => (
                                                <li key={item.id}>
                                                    <button onClick={() => handleResultClick(item)} className="w-full flex items-center space-x-4 p-3 text-left rounded-md hover:bg-[var(--bg-tertiary)] transition-colors">
                                                        <img src={item.imageUrl} alt={item.title} className="w-20 h-12 object-cover rounded flex-shrink-0 bg-[var(--card-bg)]" />
                                                        <div>
                                                            <h4 className="font-bold text-[var(--text-primary)]">{item.title}</h4>
                                                            <p className="text-sm text-[var(--text-muted)]">{item.category}</p>
                                                        </div>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        !summary.isLoading && (
                                            <div className="text-center p-8 text-[var(--text-muted)]">
                                                <p>No results found for "{searchQuery}"</p>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}


            {/* Mobile Menu Panel */}
            <div 
                className={`fixed inset-0 z-50 bg-[var(--bg-secondary)] transform transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-menu-title"
            >
                <div className="container mx-auto px-4 md:px-12 flex items-center justify-between h-16 md:h-20">
                    <button onClick={handleLogoInteraction} aria-label="Go to home page">
                        <h1 id="mobile-menu-title" className="font-bebas text-3xl md:text-4xl font-black text-[var(--accent-primary)] tracking-widest uppercase">Atul Harsha</h1>
                    </button>
                    <button onClick={() => setIsMenuOpen(false)} className="text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors" aria-label="Close menu">
                        <CloseIcon />
                    </button>
                </div>
                <nav className="flex flex-col items-center justify-center pt-16">
                    <ul className="flex flex-col items-center space-y-8">
                        {visibleNavLinks.map(link => (
                            <li key={link.href}>
                                <a 
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={
                                        link.href === '#/hire-me'
                                        ? 'text-2xl font-bold bg-[var(--accent-primary)] text-white px-6 py-3 rounded-md'
                                        : `text-2xl font-bold transition-colors ${currentRoute === link.href ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`
                                    }
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>
    );
};

export default Header;
