import React from 'react';
import { useAudio } from '../hooks/useAudio';

interface CategoryNavProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, activeCategory, onSelectCategory }) => {
  const { playSound } = useAudio();
  return (
    <div className="container mx-auto px-4 md:px-12 py-3">
      <div className="flex items-center space-x-2 sm:space-x-4 overflow-x-auto carousel-scrollbar">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            onMouseEnter={() => playSound('hover-sound')}
            className={`
              px-4 py-2 text-sm font-bold rounded-full whitespace-nowrap transition-colors duration-200
              ${activeCategory === category 
                ? 'bg-red-600 text-white' 
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryNav;