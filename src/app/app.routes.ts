import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'slideshow', loadComponent: () => import('./slideshow.component').then((m) => m.SlideshowComponent) },
  { path: 'thumbnails', loadComponent: () => import('./thumbnails.component').then((m) => m.ThumbnailsComponent) },
  { path: 'images', loadComponent: () => import('./images.component').then((m) => m.ImagesComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'slideshow' },
  { path: '**', redirectTo: 'slideshow' },
];
