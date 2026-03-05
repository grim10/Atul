
import React, { useState, useEffect, useMemo } from 'react';
import Hero from '../components/Hero';
import Carousel from '../components/Carousel';
import CategoryNav from '../components/CategoryNav';
import DirectorsCut from '../components/DirectorsCut';
import RecommendedForYou from '../components/RecommendedForYou';
import WhyHireMe from '../components/WhyHireMe';
import CallToAction from '../components/CallToAction';
import InterestProfile from '../components/InterestProfile';
import CareerArc from '../components/CareerArc';
import Playbook from '../components/Playbook';

import { PORTFOLIO_DATA, ABOUT_ME_DATA } from '../constants';
import { PortfolioItem, CuratedPath, InterviewQuestion } from '../types';

interface HomePageProps {
  curatedPath: CuratedPath | null;
  curatedItems: PortfolioItem[];
  savedItemsList: PortfolioItem[];
  persona: string;
  onOpenChartModal: () => void;
  onCardClick: (item: PortfolioItem, element: HTMLElement | null, options?: { playSound?: boolean }) => void;
  savedItems: number[];
  onToggleSave: (itemId: number) => void;
  isDevMode: boolean;
  curatedPathIds: number[];
  isModalOpen: boolean;
  generatedImages: Record<number, string>;
  onGenerateImage: (item: PortfolioItem) => void;
  generatingImageId: number | null;
  onNavigate: (path: string) => void;
  currentTheme: string;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
  onStartTour: () => void;
  focusedItemId: number | null;
  viewedItems: PortfolioItem[];
  onQuestionSelect: (question: InterviewQuestion) => void;
}

const HomePage: React.FC<HomePageProps> = ({
  curatedPath,
  curatedItems,
  savedItemsList,
  persona,
  onOpenChartModal,
  onCardClick,
  savedItems,
  onToggleSave,
  isDevMode,
  curatedPathIds,
  isModalOpen,
  generatedImages,
  onGenerateImage,
  generatingImageId,
  onNavigate,
  currentTheme,
  onNarrate,
  narratingItemId,
  isNarratingLoading,
  onStartTour,
  focusedItemId,
  viewedItems,
  onQuestionSelect,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [deepDive, setDeepDive] = useState<{ tag: string; items: PortfolioItem[] } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 2000); // Duration of hero animation
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Only run this check once to set the deep dive.
    if (deepDive) return;

    const totalInteractions = new Set([...viewedItems.map(i => i.id), ...savedItemsList.map(i => i.id)]).size;
    
    if (totalInteractions < 3) return;

    const MAJOR_TAGS = ['GenAI', 'Product', 'SEO', 'Leadership', 'AI/ML', 'EdTech'];
    const tagCounts: Record<string, number> = {};
    
    [...viewedItems, ...savedItemsList].forEach(item => {
        item.tags.forEach(tag => {
            if (MAJOR_TAGS.includes(tag)) {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            }
        });
    });

    const topTagEntry = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0];

    // Check if the top tag has at least 3 occurrences.
    if (topTagEntry && topTagEntry[1] >= 3) {
        const topTag = topTagEntry[0];
        const deepDiveItems = PORTFOLIO_DATA.filter(item => item.tags.includes(topTag));
        // Also ensure we don't show a deep dive for something with only 1 or 2 items.
        if (deepDiveItems.length > 2) {
            setDeepDive({ tag: topTag, items: deepDiveItems });
        }
    }
  }, [viewedItems, savedItemsList, deepDive]);
  
  const experienceItems = useMemo(() => PORTFOLIO_DATA.filter(item => item.category === 'Experience'), []);
  const projectItems = useMemo(() => PORTFOLIO_DATA.filter(item => item.category === 'Project'), []);
  const skillItems = useMemo(() => PORTFOLIO_DATA.filter(item => item.category === 'Skill'), []);

  const allCategories = useMemo(() => {
    const tags = new Set<string>();
    PORTFOLIO_DATA.forEach(item => item.tags.forEach(tag => tags.add(tag)));
    return ['All', ...Array.from(tags)];
  }, []);

  const heroItem = curatedItems.length > 0 ? curatedItems[0] : experienceItems[0];
  
  const commonCarouselProps = {
    onCardClick: (item: PortfolioItem, element: HTMLElement | null) => onCardClick(item, element),
    savedItems: savedItems,
    onToggleSave: onToggleSave,
    activeCategory: activeCategory,
    isDevMode: isDevMode,
    curatedIds: curatedPathIds,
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
    <>
      <Hero 
        heroItem={heroItem}
        aboutData={ABOUT_ME_DATA}
        onPlayClick={(item) => onCardClick(item, null, { playSound: false })}
        persona={persona}
        isInitialLoad={isInitialLoad}
        isDevMode={isDevMode}
        currentTheme={currentTheme}
        onOpenChartModal={onOpenChartModal}
        onNavigate={onNavigate}
        onStartTour={onStartTour}
      />

      <div className={`relative z-20 space-y-4 md:space-y-12 pb-16 transition-all duration-1000 ease-out ${isInitialLoad ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`} style={{transitionDelay: isInitialLoad ? '500ms' : '0ms'}}>
        <div className="pt-12">
          
          <InterestProfile
            viewedItems={viewedItems}
            savedItems={savedItemsList}
          />

          <CategoryNav categories={allCategories} activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

          {curatedItems.length > 0 && (
            <Carousel 
              title={curatedPath?.title || 'Curated For You'}
              items={curatedItems} 
              category="Curated"
              {...commonCarouselProps}
            />
          )}

          {viewedItems.length > 2 && (
            <RecommendedForYou 
              viewedItems={viewedItems} 
              onCardClick={(item, el) => onCardClick(item, el)}
              generatedImages={generatedImages}
            />
          )}
          
          {deepDive && (
            <Carousel 
              title={`Deep Dive: ${deepDive.tag}`}
              items={deepDive.items} 
              category={`DeepDive-${deepDive.tag}`}
              {...commonCarouselProps}
            />
          )}

          {savedItemsList.length > 0 && (
              <Carousel 
                title="My List" 
                items={savedItemsList} 
                category="MyList"
                {...commonCarouselProps}
              />
          )}
          
          <Carousel 
            title="Experience" 
            items={experienceItems} 
            category="Experience"
            viewAllHref="#/experience"
            onNavigate={onNavigate}
            {...commonCarouselProps}
          />

          <Carousel 
            title="Projects" 
            items={projectItems} 
            category="Project"
            viewAllHref="#/projects"
            onNavigate={onNavigate}
            {...commonCarouselProps}
          />
          
          <Carousel 
            title="Skills Deep Dive" 
            items={skillItems} 
            category="Skill"
            viewAllHref="#/skills"
            onNavigate={onNavigate}
            {...commonCarouselProps}
          />
          
          <CallToAction onNavigate={onNavigate} />
          
          <Playbook onCardClick={onCardClick} />

          <CareerArc onItemClick={(item) => onCardClick(item, null)} onNavigate={onNavigate} />

          <WhyHireMe onCardClick={onCardClick} onNavigate={onNavigate} />
          
          <DirectorsCut
            viewedItems={viewedItems}
            savedItems={savedItemsList}
            onQuestionSelect={onQuestionSelect}
          />
        </div>
      </div>
    </>
  );
};

export default HomePage;
