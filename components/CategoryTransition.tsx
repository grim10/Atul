import React from 'react';
import { useInView } from '../hooks/useInView';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import LetsTalkIcon from './icons/LetsTalkIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

interface CategoryTransitionProps {
    category: 'Experience' | 'Project' | 'Skill';
    onNavigate: (path: string) => void;
}

const data = {
    Experience: {
        title: "The Story Behind the Work",
        description: "Now that you've seen my experience, explore the projects I built along the way.",
        href: "#/projects",
        buttonText: "View Projects",
        Icon: BrainCircuitIcon,
    },
    Project: {
        title: "The Skills Behind the Projects",
        description: "These projects were built on a foundation of core competencies. See the full breakdown.",
        href: "#/skills",
        buttonText: "Explore Skills",
        Icon: BriefcaseIcon,
    },
    Skill: {
        title: "Ready to Collaborate?",
        description: "Let's connect and discuss how my skills can bring value to your team.",
        href: "#/hire-me",
        buttonText: "Get In Touch",
        Icon: LetsTalkIcon,
    }
}

const CategoryTransition: React.FC<CategoryTransitionProps> = ({ category, onNavigate }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { threshold: 0.3 });
    const cta = data[category];
    if (!cta) return null;
    const Icon = cta.Icon;

    return (
        <div ref={ref} className={`mt-24 transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative rounded-lg p-8 bg-[var(--bg-tertiary)]/50 border border-[var(--border-primary)] flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center space-x-6">
                    <div className="hidden sm:block p-3 bg-[var(--accent-primary)]/20 rounded-full">
                         <Icon className="w-10 h-10 text-[var(--accent-primary)]" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-[var(--text-primary)]">{cta.title}</h3>
                        <p className="text-[var(--text-muted)] mt-1 max-w-lg">{cta.description}</p>
                    </div>
                </div>
                <a
                    href={cta.href}
                    onClick={(e) => { e.preventDefault(); onNavigate(cta.href); }}
                    className="flex-shrink-0 inline-flex items-center justify-center px-6 py-3 bg-[var(--accent-primary)] text-white font-bold rounded-md hover:bg-[var(--accent-secondary)] transition-transform hover:scale-105"
                >
                    <span>{cta.buttonText}</span>
                    <ChevronRightIcon className="w-5 h-5 ml-2" />
                </a>
            </div>
        </div>
    );
}

export default CategoryTransition;