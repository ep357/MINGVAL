export interface PartnerProfile {
  id: string;
  name: string;
  age: number;
  distance: string;
  rating: string;
  image: string;
  bannerImage?: string;
  description: string;
  location: string;
  college?: string;
  job?: string;
  interests: string[];
  availableDays: string[];
  contactInfo?: {
    phone?: string;
    email?: string;
  };
  stats: {
    sessions: number;
    rating: number;
    experience: string;
  };
  pricing: {
    perHour: number;
    currency: string;
  };
  verified: boolean;
}

export interface Event {
  id: string;
  title: string;
  image: string;
  distance: string;
  rating: string;
  location: string;
  date: string;
  attending: string;
  description: string;
  tags: string[];
  price?: number;
  organizer?: string;
}

export interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  profileImage?: string;
  bannerImage?: string;
  bio: string;
  interests: string[];
  college?: string;
  job?: string;
  availableDays: string[];
  stats: {
    sessions: number;
    rating: number;
    experience: string;
  };
}