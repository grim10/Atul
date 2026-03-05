import React from 'react';

export interface PortfolioItem {
  id: number;
  title: string;
  subtitle?: string;
  category: 'Experience' | 'Project' | 'Skill';
  tags: string[];
  imageUrl: string;
  videoUrl?: string;
  description: string;
  details: string[];
  metadata?: {
      [key: string]: string;
  }
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Profile {
  name: string;
  avatarUrl: string;
  color?: string;
  isCustom?: boolean;
  interests?: string[];
}

export interface CuratedPath {
  title: string;
  ids: number[];
}

export type DescriptionPart = {
    type: 'text';
    content: string;
} | {
    type: 'link';
    content: string;
    targetType: 'item';
    targetId: number;
} | {
    type: 'link';
    content: string;
    targetType: 'page';
    targetPath: string;
};

export type StructuredContent = {
    type: 'heading' | 'paragraph' | 'list';
    content: string | string[];
};

export interface InterviewQuestion {
  id: number;
  question: string;
  tags: (string | number)[];
}

export interface VoiceAssistantTranscript {
  id: string;
  source: 'user' | 'model';
  text: string;
  isFinal: boolean;
}

export interface UserProgress {
  savedItemsCount: number;
  imageGenerations: number;
  sectionsVisited: Set<string>;
  easterEggsFound: number;
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    criteria: (progress: UserProgress) => boolean;
}

export type ReactionType = 'insightful' | 'innovative';
export type StoredUserReactions = Record<number, ReactionType>;
export type StoredAggregateReactions = Record<number, {
    insightful: number;
    innovative: number;
}>;

// --- Guided Tour Types ---
export type TourPersona = 'innovation' | 'growth' | 'technical' | 'leadership';

export interface TourChoice {
    label: string;
    targetId: number | 'end';
    personaTag?: TourPersona;
}

export interface TourStep {
    title?: string;
    prompt: string;
    options: [TourChoice, TourChoice];
}

export interface TourPath {
    default: TourStep;
    [key: string]: TourStep | undefined;
}


declare global {
  interface Window {
    VANTA: any;
    portfolioAPI: any;
    THREE: any;
    Matter: any;
    marked: {
      parse(markdownString: string, options?: any): string;
    };
  }
  namespace JSX {
    interface IntrinsicElements {
      // FIX: Add index signature to allow all standard HTML tags and fix numerous JSX compilation errors.
      [elemName: string]: any;
    }
  }
}