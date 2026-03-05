import React from 'react';
import { useAudio } from '../hooks/useAudio';

interface ProjectFilterNavProps {
  tags: string[];
  activeTag: string;
  onSelectTag: (tag: string) => void;
}

const ProjectFilterNav: React.FC<ProjectFilterNavProps> = ({ tags, activeTag, onSelectTag }) => {
  const { playSound } = useAudio();
  return (
    <div className="mb-8">
      <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto carousel-scrollbar pb-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onSelectTag(tag)}
            onMouseEnter={() => playSound('hover-sound')}
            className={`
              px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 border-2
              ${activeTag === tag 
                ? 'bg-red-600 text-white border-red-600' 
                : 'bg-slate-800/80 text-slate-300 border-transparent hover:border-slate-600'
              }
            `}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectFilterNav;