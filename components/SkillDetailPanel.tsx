import React from 'react';
import { PortfolioItem } from '../types';
import CloseIcon from './icons/CloseIcon';
import LinkIcon from './icons/LinkIcon';

type Skill = { name: string; proficiency: number; keywords: string[] };
type SkillCategory = { title: string; skills: Skill[]; icon: React.FC<{ className?: string }>; description: string };
type Orb = {
  id: string;
  skill: Skill;
  category: SkillCategory;
  relatedItems: PortfolioItem[];
};

interface SkillDetailPanelProps {
  orb: Orb | null;
  onClose: () => void;
  onItemClick: (item: PortfolioItem) => void;
  categoryColor: string;
}

const SkillBar: React.FC<{ proficiency: number, color: string }> = ({ proficiency, color }) => (
    <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden mt-2">
        <div
            className="h-2.5 rounded-full"
            style={{
                width: `${proficiency}%`,
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}, 0 0 12px ${color}`
            }}
        ></div>
    </div>
);

const SkillDetailPanel: React.FC<SkillDetailPanelProps> = ({ orb, onClose, onItemClick, categoryColor }) => {
  if (!orb) return null;

  const IconComponent = orb.category.icon;

  return (
    <div
      className={`absolute top-0 right-0 h-full w-full max-w-sm bg-black/50 backdrop-blur-lg border-l border-white/10
                 transform transition-transform duration-500 ease-in-out z-40
                 ${orb ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="p-6 h-full flex flex-col">
        <header className="flex justify-between items-center pb-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 text-white"><IconComponent /></div>
            <h2 className="text-xl font-bold text-white">{orb.category.title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close details">
            <CloseIcon />
          </button>
        </header>

        <div className="mt-6 flex-1 overflow-y-auto carousel-scrollbar">
          <div className="p-4 rounded-lg" style={{ borderLeft: `4px solid ${categoryColor}` }}>
            <h3 className="text-2xl font-bold text-white">{orb.skill.name}</h3>
            <p className="text-sm font-semibold mt-1" style={{color: categoryColor}}>Proficiency: {orb.skill.proficiency}%</p>
            <SkillBar proficiency={orb.skill.proficiency} color={categoryColor} />
          </div>

          <div className="mt-8">
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-sm">Description</h4>
            <p className="mt-2 text-slate-300 font-light">
                {orb.category.description.replace(orb.category.title.toLowerCase(), `the domain of **${orb.category.title}**`)}
                This proficiency in **{orb.skill.name}** is a key component of this capability.
            </p>
          </div>

          <div className="mt-8">
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-sm">Portfolio Evidence</h4>
            {orb.relatedItems.length > 0 ? (
                <ul className="mt-3 space-y-2">
                    {orb.relatedItems.map(item => (
                        <li key={item.id}>
                            <button
                                onClick={() => onItemClick(item)}
                                className="w-full text-left flex items-start space-x-3 p-3 rounded-md hover:bg-white/10 transition-colors"
                            >
                                <LinkIcon className="w-4 h-4 mt-1 text-slate-500 flex-shrink-0" />
                                <span className="text-slate-200 font-medium">{item.title}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-2 text-slate-500 italic text-sm">No direct projects linked. This is a foundational skill applied across multiple areas.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetailPanel;