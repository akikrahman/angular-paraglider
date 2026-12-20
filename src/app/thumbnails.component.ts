import { Component, OnInit, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Picture } from './picture';
import { PictureService } from './picture.service';

@Component({
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="page-heading"><p class="eyebrow">The collection</p><h1>Memories in the air.</h1><p>Select a photograph to bring it into focus.</p></section>
    <section class="gallery-layout" aria-label="Paragliding photo gallery">
      <div class="featured-photo" [style.background-image]="selected ? 'url(' + imageUrl(selected) + ')' : null" role="img" [attr.aria-label]="selected ? 'Selected paragliding photo ' + selected.id : 'Loading selected photo'"></div>
      <div class="thumb-grid">
        @for (picture of pictures; track picture.id) {
          <button class="thumb" [class.selected]="selected?.id === picture.id" (click)="selected = picture" [attr.aria-label]="'Show photo ' + picture.id" [attr.aria-pressed]="selected?.id === picture.id">
            <img [src]="imageUrl(picture)" [alt]="'Paragliding photo ' + picture.id" loading="lazy">
            <span>{{ picture.id | number:'3.0-0' }}</span>
          </button>
        }
      </div>
    </section>
  `,
})
export class ThumbnailsComponent implements OnInit {
  private readonly service = inject(PictureService);
  pictures: Picture[] = [];
  selected?: Picture;
  ngOnInit(): void {
    this.service.getPictures().subscribe({ next: (pictures) => { this.pictures = pictures; this.selected = pictures[0]; }, error: () => { this.pictures = []; } });
  }
  imageUrl(picture: Picture): string { return this.service.imageUrl(picture); }
}
