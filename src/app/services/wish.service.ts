
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { WishWithPriority, WishCategory } from '../models/wish.model';

@Injectable({
  providedIn: 'root',
})
export class WishService {
  private readonly STORAGE_KEY = 'wishes';
  private wishesSubject = new BehaviorSubject<WishWithPriority[]>(this.loadWishes());

  get wishes$(): Observable<WishWithPriority[]> {
    return this.wishesSubject.asObservable();
  }

  private loadWishes(): WishWithPriority[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const wishes = JSON.parse(stored);
      return wishes.map((w: WishWithPriority) => ({
        ...w,
        createdAt: new Date(w.createdAt),
      }));
    }
    return [];
  }

  private saveWishes(wishes: WishWithPriority[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(wishes));
    this.wishesSubject.next(wishes);
  }

  addWish(title: string, description: string, category: WishCategory): WishWithPriority {
    const newWish: WishWithPriority = {
      id: this.generateId(),
      title,
      description,
      category,
      createdAt: new Date(),
      isGranted: false,
      priority: 'medium',
    };

    const wishes = [...this.wishesSubject.value, newWish];
    this.saveWishes(wishes);
    return newWish;
  }

  updateWish(id: string, updates: Partial<WishWithPriority>): void {
    const wishes = this.wishesSubject.value.map((wish) =>
      wish.id === id ? { ...wish, ...updates } : wish
    );
    this.saveWishes(wishes);
  }

  deleteWish(id: string): void {
    const wishes = this.wishesSubject.value.filter((wish) => wish.id !== id);
    this.saveWishes(wishes);
  }

  toggleGranted(id: string): void {
    const wishes = this.wishesSubject.value.map((wish) =>
      wish.id === id ? { ...wish, isGranted: !wish.isGranted } : wish
    );
    this.saveWishes(wishes);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
