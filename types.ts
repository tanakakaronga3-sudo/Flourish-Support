
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'elderly' | 'youth' | 'general';
  fullDescription: string[];
  features: string[];
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface CareVision {
  plan: string;
  imageUrl: string;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  JOBS = 'jobs',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact',
  PLANNER = 'planner'
}
