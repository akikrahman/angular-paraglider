import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { Picture } from './picture';
import { PictureService } from './picture.service';

@Component({
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  template: `
    <section class="page-heading"><p class="eyebrow">Browse by number</p><h1>Find a moment.</h1><p>Search the collection by photo ID or filename.</p></section>
    <label class="search-label" for="photo-search">Search photos</label>
    <input id="photo-search" class="search-input" type="search" [(ngModel)]="query" placeholder="Try 42 or G003…" autocomplete="off">
    <p class="result-count">{{ filtered.length }} {{ filtered.length === 1 ? 'photo' : 'photos' }}</p>
    <section class="results-grid">
      @for (picture of filtered; track picture.id) {
        <article class="result-card"><img [src]="imageUrl(picture)" [alt]="'Paragliding photo ' + picture.id" loading="lazy"><div><span>Photo {{ picture.id | number:'3.0-0' }}</span><small>{{ picture.name }}</small></div></article>
      } @empty {
        <p class="empty-state">No photos match that search. Try another ID or filename.</p>
      }
    </section>
  `,
})
export class ImagesComponent implements OnInit {
  private readonly service = inject(PictureService);
  pictures: Picture[] = [];
  query = '';
  get filtered(): Picture[] {
    const query = this.query.trim().toLowerCase();
    return query ? this.pictures.filter((picture) => String(picture.id).includes(query) || picture.name.toLowerCase().includes(query)) : this.pictures;
  }
  ngOnInit(): void { this.service.getPictures().subscribe({ next: (pictures) => { this.pictures = pictures; }, error: () => { this.pictures = []; } }); }
  imageUrl(picture: Picture): string { return this.service.imageUrl(picture); }
}
