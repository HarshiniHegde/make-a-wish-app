
import { Wish } from './wish.model';

export interface WishWithPriority extends Wish {
  priority: 'low' | 'medium' | 'high';
}
