import React from 'react';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import { PortfolioItem } from '../types';

interface MyListPageProps {
  items: PortfolioItem[];
  onCardClick: (item: PortfolioItem, element: HTMLElement | null) => void;
  savedItems: number[];
  onToggleSave: (itemId: number) => void;
  isModalOpen: boolean;
  generatedImages: Record<number, string>;
  onGenerateImage: (item: PortfolioItem) => void;
  generatingImageId: number | null;
  onNarrate: (item: PortfolioItem) => void;
  narratingItemId: number | null;
  isNarratingLoading: boolean;
}

const MyListPage: React.FC<MyListPageProps> = ({ items, onCardClick, savedItems, onToggleSave, isModalOpen, generatedImages, onGenerateImage, generatingImageId, onNarrate, narratingItemId, isNarratingLoading }) => {
  if (items.length === 0) {
    return (
        <div className="container mx-auto px-4 md:px-12 py-16 pt-32 min-h-[60vh]">
            <EmptyState 
                title="My List"
                message="Your list is empty. Browse the portfolio and click the '+' icon on any item to save it here for later."
            />
        </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 md:px-12 py-16 pt-32 animate-fade-in-subtle">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">My List</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-4">
        {items.map(item => (
          <Card 
            key={item.id}
            item={item}
            onClick={onCardClick}
            isSaved={savedItems.includes(item.id)}
            onToggleSave={onToggleSave}
            isModalOpen={isModalOpen}
            generatedImageUrl={generatedImages[item.id]}
            onGenerateImage={onGenerateImage}
            isGeneratingImage={generatingImageId === item.id}
            onNarrate={onNarrate}
            narratingItemId={narratingItemId}
            isNarratingLoading={isNarratingLoading}
          />
        ))}
      </div>
    </div>
  );
};

export default MyListPage;