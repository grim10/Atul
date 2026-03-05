import React, { useState, useMemo, useEffect, useRef } from 'react';
import { SKILL_CATEGORIES, PORTFOLIO_DATA } from '../constants';
import { PortfolioItem } from '../types';
import SkillIcon from './icons/SkillIcon'; // New component for individual skill icons

// --- HELPER ICONS ---
const DownloadIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);
const LinkIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>;


// --- HELPER FUNCTIONS ---
const getProficiencyLabel = (score: number): string => {
    if (score >= 95) return 'Expert';
    if (score >= 85) return 'Advanced';
    if (score >= 75) return 'Proficient';
    return 'Practitioner';
};


// --- CHILD COMPONENT: SkillCard ---
type Skill = (typeof SKILL_CATEGORIES)[0]['skills'][0] & { description?: string };

const SkillCard: React.FC<{ skill: Skill; onItemClick: (item: PortfolioItem) => void; delay: number }> = ({ skill, onItemClick, delay }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    const relatedItems = useMemo(() =>
        PORTFOLIO_DATA.filter(item =>
            skill.keywords.some(keyword =>
                `${item.title} ${item.tags.join(' ')} ${item.description}`.toLowerCase().includes(keyword.toLowerCase())
            )
        ).slice(0, 3),
        [skill.keywords]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.1 });

        const currentRef = cardRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }
        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);
    
    return (
        <div
            ref={cardRef}
            className={`group/skillcard relative bg-[var(--bg-tertiary)]/50 backdrop-blur-sm border border-[var(--border-primary)]/50 rounded-xl p-6 flex flex-col transition-all duration-500 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 text-[var(--accent-primary)] bg-[var(--bg-secondary)] rounded-lg p-2.5 flex-shrink-0">
                    <SkillIcon iconKey={skill.iconKey} />
                </div>
                <div>
                    <h4 className="text-lg font-bold text-[var(--text-primary)] leading-tight">{skill.name}</h4>
                    {skill.isCore && (
                         <span className="text-xs font-semibold bg-[var(--accent-secondary)]/80 text-white px-2 py-0.5 rounded-full flex-shrink-0 mt-1 inline-block">Core Competency</span>
                    )}
                </div>
            </div>
            
            {skill.description && (
                <p className="text-sm text-[var(--text-muted)] font-light mt-4 flex-grow">{skill.description}</p>
            )}

            <div className="mt-4">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider">{getProficiencyLabel(skill.proficiency)}</span>
                    <span className="text-sm font-semibold text-[var(--text-secondary)]">{skill.proficiency}%</span>
                </div>
                <div className="h-2 w-full bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)] rounded-full transition-all duration-1000 ease-out"
                        style={{
                            width: isInView ? `${skill.proficiency}%` : '0%',
                            transitionDelay: `${delay + 300}ms`
                        }}
                    />
                </div>
            </div>

            {/* Evidence Tooltip on hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg shadow-2xl opacity-0 group-hover/skillcard:opacity-100 transition-opacity pointer-events-none z-10">
                <h5 className="font-bold text-[var(--accent-primary)] text-sm mb-2">Evidence in Portfolio</h5>
                {relatedItems.length > 0 ? (
                    <ul className="space-y-2">
                        {relatedItems.map(item => (
                            <li key={item.id} onClick={() => onItemClick(item)} className="flex items-start text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer pointer-events-auto">
                                <LinkIcon className="w-3 h-3 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{item.title}</span>
                            </li>
                        ))}
                    </ul>
                ) : <p className="text-xs text-[var(--text-muted)] italic">Foundational skill applied across various projects.</p>}
                 <div className="absolute left-1/2 -translate-x-1/2 bottom-[-9px] w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[var(--bg-secondary)]"></div>
            </div>
        </div>
    );
};


// --- MAIN COMPONENT: SkillsMatrix ---
const SkillsMatrix: React.FC<{ onItemClick: (item: PortfolioItem) => void }> = ({ onItemClick }) => {
    let skillCount = 0;
    return (
        <div className="space-y-16">
            <div className="flex justify-end">
                <a 
                    href="#/resume"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-[var(--bg-tertiary)] text-[var(--text-primary)] px-4 py-2 rounded-md hover:bg-[var(--accent-primary)] transition-colors transform hover:scale-105"
                >
                    <DownloadIcon />
                    <span className="text-sm font-semibold">View & Download Resume</span>
                </a>
            </div>

            {SKILL_CATEGORIES.map((category) => {
                const CategoryIcon = category.icon;
                return (
                    <section key={category.title}>
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="w-10 h-10 text-[var(--accent-primary)] flex-shrink-0">
                               <CategoryIcon />
                            </div>
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">{category.title}</h3>
                                <p className="text-[var(--text-muted)] text-sm md:text-base">{category.description}</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {category.skills.map((skill) => {
                                const delay = skillCount * 75; // Stagger animation
                                skillCount++;
                                return <SkillCard key={skill.name} skill={skill} onItemClick={onItemClick} delay={delay} />;
                            })}
                        </div>
                    </section>
                );
            })}
        </div>
    );
};

export default SkillsMatrix;