import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="site-header">
      <a class="brand" routerLink="/slideshow" aria-label="The Paraglide home">THE PARAGLIDE</a>
      <nav aria-label="Main navigation">
        <a routerLink="/slideshow" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Slideshow</a>
        <a routerLink="/thumbnails" routerLinkActive="active">Gallery</a>
        <a routerLink="/images" routerLinkActive="active">Find a photo</a>
      </nav>
    </header>
    <main><router-outlet /></main>
    <footer>Ölüdeniz, Türkiye <span>·</span> A paragliding photo journal</footer>
  `,
})
export class AppComponent {}
