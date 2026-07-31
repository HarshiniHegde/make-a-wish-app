import { Routes } from '@angular/router';
import { WishListComponent } from './components/wish-list/wish-list.component';

export const routes: Routes = [
  { path: '', component: WishListComponent },
  { path: '**', redirectTo: '' },
];
