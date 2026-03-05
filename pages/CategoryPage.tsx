import React, { useMemo, useEffect, useRef, useState } from 'react';
import Card from '../components/Card';
import ExperienceTimeline from '../components/ExperienceTimeline';
import SkillsMatrix from '../components/SkillsMatrix';
import Carousel from '../components/Carousel';
import ProjectFilterNav from '../components/ProjectFilterNav';
import CategoryTransition from '../components/CategoryTransition';
import { PORTFOLIO_DATA, PROJECT_CATEGORIES } from '../constants';
import { PortfolioItem } from '../types';

interface CategoryPageProps {
  category: 'Experience' | 'Project' | 'Skill';
  onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
  savedItems: number[];
  onToggleSave: (itemId: number) => void;
  isModalOpen: boolean;
  generatedImages: Record<number, string>;
  onGenerateImage: (item: PortfolioItem) => void;
  generatingImageId: number | null;
  currentTheme: string;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
  focusedItemId: number | null;
  onNavigate: (path: string) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = (props) => {
  const { 
    category, 
    onCardClick, 
    savedItems, 
    onToggleSave, 
    isModalOpen, 
    generatedImages, 
    onGenerateImage, 
    generatingImageId,
    currentTheme,
    onNarrate,
    narratingItemId,
    isNarratingLoading,
    focusedItemId,
    onNavigate,
  } = props;
  
  const vantaRef = useRef(null);

  useEffect(() => {
      let vantaEffect: any = null;
      if (category === 'Experience' && vantaRef.current) {
          const vantaThemes: Record<string, any> = {
              dark: { backgroundColor: 0x0, color1: 0xe50914, color2: 0x321ec3 },
              light: { backgroundColor: 0xf5f5f5, color1: 0xe50914, color2: 0x1d4ed8 },
              cyberpunk: { backgroundColor: 0x0d0221, color1: 0xff00c1, color2: 0x00f0ff }
          };
          const themeConfig = vantaThemes[currentTheme] || vantaThemes.dark;
          
          vantaEffect = window.VANTA.BIRDS({
              el: vantaRef.current,
              mouseControls: true,
              touchControls: true,
              gyroControls: true,
              minHeight: 200.00,
              minWidth: 200.00,
              scale: 1.00,
              scaleMobile: 1.00,
              colorMode: "lerpGradient",
              birdSize: 1.0,
              wingSpan: 20.00,
              speedLimit: 7.00,
              separation: 32.00,
              alignment: 58.00,
              cohesion: 100.00,
              ...themeConfig
          });
      }
      return () => {
          if (vantaEffect) vantaEffect.destroy();
      };
  }, [category, currentTheme]);

  const experienceItems = useMemo(() => 
    PORTFOLIO_DATA.filter(item => item.category === 'Experience').sort((a, b) => b.id - a.id),
    []
  );

  const projectItems = useMemo(() => 
    PORTFOLIO_DATA.filter(item => item.category === 'Project'),
    []
  );
  
  const [activeProjectTag, setActiveProjectTag] = useState('All Projects');

  const projectTags = useMemo(() => {
    const tags = new Set<string>();
    const nonTechTags = new Set(['Product', 'EdTech', 'UI/UX', 'Lead Generation', 'Content Strategy', 'Content Creation', 'Psychology', 'Data-Driven', 'Marketing Funnel']);
    PORTFOLIO_DATA.filter(item => item.category === 'Project').forEach(item => {
        item.tags.forEach(tag => {
            if (!nonTechTags.has(tag)) {
                 tags.add(tag);
            }
        });
    });
    const sortedTags = Array.from(tags).sort();
    return ['All Projects', ...sortedTags];
  }, []);

  const filteredProjectItems = useMemo(() => {
      if (activeProjectTag === 'All Projects') {
          return projectItems;
      }
      return projectItems.filter(item => item.tags.includes(activeProjectTag));
  }, [projectItems, activeProjectTag]);


  const renderContent = () => {
    switch (category) {
      case 'Experience':
        return <ExperienceTimeline items={experienceItems} onItemClick={(item) => onCardClick(item, null)} />;

      case 'Project':
        return (
          <>
            <ProjectFilterNav 
                tags={projectTags} 
                activeTag={activeProjectTag} 
                onSelectTag={setActiveProjectTag} 
            />
            <div className="space-y-12 mt-8">
              {PROJECT_CATEGORIES.map(projCategory => {
                const categoryItems = filteredProjectItems.filter(item =>
                  item.tags.some(tag => projCategory.tags.includes(tag))
                );
                if (categoryItems.length === 0) return null;
                
                const commonCarouselProps = {
                  onCardClick: onCardClick,
                  savedItems: savedItems,
                  onToggleSave: onToggleSave,
                  activeCategory: 'All', // No sub-filtering needed
                  isDevMode: false,
                  curatedIds: [], // Not curated
                  isModalOpen: isModalOpen,
                  generatedImages: generatedImages,
                  onGenerateImage: onGenerateImage,
                  generatingImageId: generatingImageId,
                  onNarrate: onNarrate,
                  narratingItemId: narratingItemId,
                  isNarratingLoading: isNarratingLoading,
                  focusedItemId: focusedItemId,
                };

                return (
                  <Carousel
                    key={projCategory.title}
                    title={projCategory.title}
                    items={categoryItems}
                    category={projCategory.title}
                    {...commonCarouselProps}
                  />
                );
              })}
               {filteredProjectItems.length === 0 && (
                 <div className="text-center py-16 text-slate-400">
                    <h3 className="text-xl font-bold">No projects found</h3>
                    <p>No projects match the filter "{activeProjectTag}".</p>
                 </div>
              )}
            </div>
          </>
        );

      case 'Skill':
        return <SkillsMatrix onItemClick={(item) => onCardClick(item, null)} />;
    }
  };

  const titleMap = {
    Experience: 'Career Journey: An Infographic Timeline',
    Project: 'Project Spotlight',
    Skill: 'Skill Arsenal & Core Competencies',
  };
  
  return (
    <div className="relative min-h-[70vh]">
      {category === 'Experience' && (
        <div ref={vantaRef} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      )}
      <div className="container relative z-10 mx-auto px-4 md:px-12 py-16 pt-32 animate-fade-in-subtle">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-12 text-shadow-lg">{titleMap[category]}</h1>
        {renderContent()}
        <CategoryTransition category={category} onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default CategoryPage;