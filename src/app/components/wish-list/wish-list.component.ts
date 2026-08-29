import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WishService } from '../../services/wish.service';
import { Wish, WishCategory, WISH_CATEGORIES } from '../../models/wish.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-wish-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './wish-list.component.html',
  styleUrls: ['./wish-list.component.css'],
})
export class WishListComponent implements OnInit {
    wishes$: Observable<Wish[]>;
  categories = [
    ...WISH_CATEGORIES,
    { value: 'travel' as WishCategory, label: 'Travel' },
    { value: 'health' as WishCategory, label: 'Health' },
    { value: 'other' as WishCategory, label: 'Other' },
  ];

  newWishTitle = '';
  newWishDescription = '';
  newWishCategory: WishCategory = 'personal';

  constructor(private wishService: WishService) {
    this.wishes$ = this.wishService.wishes$;
  }

  ngOnInit(): void {}

  addWish(): void {
    if (this.newWishTitle.trim()) {
      this.wishService.addWish(
        this.newWishTitle.trim(),
        this.newWishDescription.trim(),
        this.newWishCategory
      );
      this.resetForm();
    }
  }

  deleteWish(id: string): void {
    this.wishService.deleteWish(id);
  }

  toggleGranted(id: string): void {
    this.wishService.toggleGranted(id);
  }

  getCategoryLabel(category: WishCategory): string {
    const found = this.categories.find((c) => c.value === category);
    return found ? found.label : category;
  }

  private resetForm(): void {
    this.newWishTitle = '';
    this.newWishDescription = '';
    this.newWishCategory = 'personal';
  }
}
