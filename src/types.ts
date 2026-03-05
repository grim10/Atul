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
    question: string;
    answer: StructuredContent[];
    imageUrl: string;
}

export interface VoiceAssistantTranscript {
  id: string;
  source: 'user' | 'model';
  text: string;
  isFinal: boolean;
}


declare global {
  interface Window {
    VANTA: any;
    portfolioAPI: any;
    THREE: any;
    Matter: any;
  }
}
