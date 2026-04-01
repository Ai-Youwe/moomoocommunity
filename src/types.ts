export interface Metric {
  label: string;
  value: string;
  unit?: string;
  description?: string;
  icon: string;
  color: string;
}

export interface DietEntry {
  time: string;
  label: string;
  food: string;
  calories: number;
  color: string;
}

export interface TrainingItem {
  title: string;
  subtitle: string;
  image: string;
  duration?: string;
  level?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
}

export interface Partner {
  id: string;
  name: string;
  distance: string;
  bio: string;
  tags: string[];
  avatar: string;
}

export interface Post {
  id: string;
  author: string;
  content: string;
  image?: string;
  time: string;
  likes: number;
  isAnonymous?: boolean;
}

export interface Healer {
  id: string;
  name: string;
  description: string;
  avatar: string;
  active?: boolean;
}
