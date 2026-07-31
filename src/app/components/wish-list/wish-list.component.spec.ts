
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WishListComponent } from './wish-list.component';
import { FormsModule } from '@angular/forms';
import { WishService } from '../../services/wish.service';
import { of } from 'rxjs';

describe('WishListComponent', () => {
  let component: WishListComponent;
  let fixture: ComponentFixture<WishListComponent>;
  let wishService: WishService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WishListComponent],
      imports: [FormsModule],
      providers: [
        { provide: WishService, useValue: { wishes$: of([]) } },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WishListComponent);
    component = fixture.componentInstance;
    wishService = TestBed.inject(WishService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the correct heading text', () => {
    const h2Element = fixture.nativeElement.querySelector('h2');
    expect(h2Element.textContent).toBe('My Wish List');
  });
});
