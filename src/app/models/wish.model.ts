export interface Wish {
  id: string;
  title: string;
  description: string;
  category: WishCategory;
  createdAt: Date;
  isGranted: boolean;
}

export type WishCategory = 'personal' | 'professional' | 'career' | 'travel' | 'health' | 'other';

export const WISH_CATEGORIES: { value: WishCategory; label: string }[] = [
  { value: 'personal', label: 'Personal' },
  { value: 'professional', label: 'Professional' },
  { value: 'career', label: 'Career' },
  { value: 'travel', label: 'Travel' },
  { value: 'health', label: 'Health' },
  { value: 'other', label: 'Other' },
];
