import { WishCategory } from './wish-category.enum';

export interface Wish {
  id: string;
  title: string;
  description: string;
  category: WishCategory;
  createdAt: Date;
  isGranted: boolean;
}

export type WishCategory = 'personal' | 'career' | 'travel' | 'health' | 'other' | 'professional';

export const WISH_CATEGORIES: { value: WishCategory; label: string }[] = [
  { value: 'personal', label: 'Personal' },
  { value: 'career', label: 'Career' },
  { value: 'travel', label: 'Travel' },
  { value: 'health', label: 'Health' },
  { value: 'other', label: 'Other' },
  { value: 'professional', label: 'Professional' },
];