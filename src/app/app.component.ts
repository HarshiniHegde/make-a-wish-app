import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="container">
      <header class="app-header">
                <h1>My Genie List!</h1>
        <p>Write down your wishes and make them come true!</p>
      </header>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    `
      .app-header {
        text-align: center;
        color: white;
        padding: 40px 0;
      }

      .app-header h1 {
        font-size: 2.5rem;
        margin-bottom: 10px;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
      }

      .app-header p {
        font-size: 1.1rem;
        opacity: 0.9;
      }
    `,
  ],
})
export class AppComponent {
  title = 'Make a Wish';
}
