import React, { useState, useEffect, useMemo, useRef } from 'react';
import { SKILL_CATEGORIES, PORTFOLIO_DATA } from '../constants';
import { PortfolioItem } from '../types';
import SkillDetailPanel from './SkillDetailPanel';

// Type definitions
type Skill = { name: string; proficiency: number; keywords: string[] };
type SkillCategory = { title: string; skills: Skill[]; icon: React.FC<{ className?: string }>; description: string };
type Orb = {
  id: string;
  skill: Skill;
  category: SkillCategory;
  x: number;
  y: number;
  size: number;
  relatedItems: PortfolioItem[];
};

interface SkillGalaxyProps {
  onItemClick: (item: PortfolioItem) => void;
}

const SkillGalaxy: React.FC<SkillGalaxyProps> = ({ onItemClick }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedOrb, setSelectedOrb] = useState<Orb | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const orbs = useMemo<Orb[]>(() => {
    const allOrbs: Orb[] = [];
    const categoryConfigs = [
      { // Leadership
        center: { x: 28, y: 35 },
        radius: { x: 20, y: 18 },
      },
      { // AI & Data Science
        center: { x: 50, y: 68 },
        radius: { x: 28, y: 22 },
      },
      { // Technical & Content Tools
        center: { x: 72, y: 38 },
        radius: { x: 23, y: 20 },
      },
    ];

    SKILL_CATEGORIES.forEach((category, catIndex) => {
      const config = categoryConfigs[catIndex];
      const numSkills = category.skills.length;
      
      category.skills.forEach((skill, skillIndex) => {
        const angle = (skillIndex / numSkills) * 2 * Math.PI + (Math.PI / numSkills); // Offset to space them out
        const jitterX = (Math.random() - 0.5) * 2;
        const jitterY = (Math.random() - 0.5) * 2;

        const id = `${category.title}-${skill.name}`;
        const relatedItems = PORTFOLIO_DATA.filter(item =>
          skill.keywords.some(keyword =>
            `${item.title} ${item.tags.join(' ')} ${item.description}`.toLowerCase().includes(keyword.toLowerCase())
          )
        );

        allOrbs.push({
          id,
          skill,
          category,
          x: config.center.x + Math.cos(angle) * config.radius.x + jitterX,
          y: config.center.y + Math.sin(angle) * config.radius.y + jitterY,
          size: 125, // Uniform size for better text display
          relatedItems,
        });
      });
    });
    return allOrbs;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxX = (mousePosition.x - 0.5) * -30;
  const parallaxY = (mousePosition.y - 0.5) * -30;

  const categoryColors: Record<string, string> = {
    'Leadership & Strategy': '#dc2626', // red-600
    'AI & Data Science': '#0891b2',   // cyan-600
    'Technical & Content Tools': '#10b981', // emerald-500
  };
  const categoryGlows: Record<string, string> = {
    'Leadership & Strategy': 'rgba(220, 38, 38, 0.5)', 
    'AI & Data Science': 'rgba(8, 145, 178, 0.5)',
    'Technical & Content Tools': 'rgba(16, 185, 129, 0.5)',
  };

  const handleOrbClick = (orb: Orb) => {
    setSelectedOrb(orb);
  };

  const handleClosePanel = () => {
    setSelectedOrb(null);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[80vh] bg-black rounded-lg overflow-hidden border border-slate-800 perspective-1000"
    >
      {/* Animated Starfield Background */}
      <div className="absolute inset-0 bg-stars animate-move-stars z-0"></div>

      {/* Galaxy Container with Parallax */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{ transform: `translateX(${parallaxX}px) translateY(${parallaxY}px) translateZ(0)` }}
      >
        {/* Category Titles */}
        <div className="absolute top-[35%] left-[28%] -translate-x-1/2 -translate-y-1/2 font-bebas text-6xl text-white/5 tracking-[0.3em] pointer-events-none z-10">LEADERSHIP</div>
        <div className="absolute top-[68%] left-[50%] -translate-x-1/2 -translate-y-1/2 font-bebas text-6xl text-white/5 tracking-[0.3em] pointer-events-none z-10">AI & SCIENCE</div>
        <div className="absolute top-[38%] left-[72%] -translate-x-1/2 -translate-y-1/2 font-bebas text-6xl text-white/5 tracking-[0.3em] pointer-events-none z-10">TOOLS</div>

        {/* Orbs */}
        {orbs.map((orb) => {
          const color = categoryColors[orb.category.title] || '#9ca3af';
          const glow = categoryGlows[orb.category.title] || 'rgba(156, 163, 175, 0.5)';
          return (
            <div
              key={orb.id}
              className={`
                group/orb absolute rounded-full cursor-pointer transition-all duration-300
                flex items-center justify-center text-center
                ${selectedOrb && selectedOrb.id !== orb.id ? 'opacity-10 scale-75' : 'opacity-100'}
                ${selectedOrb && selectedOrb.id === orb.id ? 'scale-110 z-30' : 'hover:scale-105 hover:z-20'}
              `}
              style={{
                left: `${orb.x}%`,
                top: `${orb.y}%`,
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: `2px solid ${color}`,
                boxShadow: `0 0 15px ${glow}, 0 0 25px ${glow} inset`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => handleOrbClick(orb)}
            >
              <span className="relative text-white font-semibold text-sm px-2 pointer-events-none">
                {orb.skill.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Detail Panel */}
      <SkillDetailPanel
        orb={selectedOrb}
        onClose={handleClosePanel}
        onItemClick={onItemClick}
        categoryColor={selectedOrb ? categoryColors[selectedOrb.category.title] : 'white'}
      />
    </div>
  );
};

export default SkillGalaxy;