
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WishService } from '../../services/wish.service';
import { WishWithPriority, WishCategory, WISH_CATEGORIES } from '../../models/wish.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-wish-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './wish-list.component.html',
  styleUrls: ['./wish-list.component.css'],
})
export class WishListComponent implements OnInit {
  wishes$: Observable<WishWithPriority[]>;
  categories = WISH_CATEGORIES;

  newWishTitle = '';
  newWishDescription = '';
  newWishCategory: WishCategory = 'personal';
  newWishPriority: 'low' | 'medium' | 'high' = 'medium';

  constructor(private wishService: WishService) {
    this.wishes$ = this.wishService.wishes$.pipe(
      map((wishes) => wishes.map(wish => ({ ...wish, priority: 'medium' })))
    );
  }

  ngOnInit(): void {}

  addWish(): void {
    if (this.newWishTitle.trim()) {
      const newWish: WishWithPriority = {
        id: this.generateId(),
        title: this.newWishTitle.trim(),
        description: this.newWishDescription.trim(),
        category: this.newWishCategory,
        createdAt: new Date(),
        isGranted: false,
        priority: this.newWishPriority,
      };

      const wishes = [...this.wishesSubject.value, newWish];
      this.saveWishes(wishes);
      this.resetForm();
    }
  }

  deleteWish(id: string): void {
    this.wishService.deleteWish(id);
  }

  toggleGranted(id: string): void {
    const wishes = this.wishesSubject.value.map((wish) =>
      wish.id === id ? { ...wish, isGranted: !wish.isGranted } : wish
    );
    this.saveWishes(wishes);
  }

  getCategoryLabel(category: WishCategory): string {
    const found = this.categories.find((c) => c.value === category);
    return found ? found.label : category;
  }

  getPriorityLabel(priority: 'low' | 'medium' | 'high'): string {
    switch (priority) {
      case 'low':
        return 'Low';
      case 'medium':
        return 'Medium';
      case 'high':
        return 'High';
    }
  }

  private resetForm(): void {
    this.newWishTitle = '';
    this.newWishDescription = '';
    this.newWishCategory = 'personal';
    this.newWishPriority = 'medium';
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
