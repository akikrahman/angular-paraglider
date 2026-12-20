import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Picture } from './picture';
import { PictureService } from './picture.service';

@Component({
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  template: `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Above the blue · Ölüdeniz</p>
        <h1>A different<br>point of view.</h1>
        <p class="hero-description">A collection of moments from the air above one of Türkiye’s most beautiful coastlines.</p>
        <div class="controls">
          <button class="button button-light" (click)="toggle()">{{ playing ? 'Pause slideshow' : 'Play slideshow' }}</button>
          <button class="button button-outline" (click)="restart()">Start over</button>
        </div>
        <p class="caption" aria-live="polite">{{ pictures.length ? 'Photo ' + (index + 1) + ' of ' + pictures.length : 'Loading photos…' }} <span>·</span> {{ now | date:'h:mm:ss a' }}</p>
      </div>
      <div class="hero-photo" [style.background-image]="current ? 'url(' + imageUrl(current) + ')' : null" role="img" [attr.aria-label]="current ? 'Paragliding photo ' + current.id : 'Paragliding photo gallery'"></div>
      <div class="hero-index">{{ current ? (current.id | number:'3.0-0') : '001' }}</div>
    </section>
  `,
})
export class SlideshowComponent implements OnInit, OnDestroy {
  private readonly service = inject(PictureService);
  pictures: Picture[] = [];
  index = 0;
  playing = false;
  now = new Date();
  private slideshowTimer?: ReturnType<typeof setInterval>;
  private clockTimer?: ReturnType<typeof setInterval>;

  get current(): Picture | undefined { return this.pictures[this.index]; }

  ngOnInit(): void {
    this.service.getPictures().subscribe({
      next: (pictures) => { this.pictures = pictures; },
      error: () => { this.pictures = []; },
    });
    this.clockTimer = setInterval(() => { this.now = new Date(); }, 1000);
  }

  ngOnDestroy(): void { this.stop(); if (this.clockTimer) clearInterval(this.clockTimer); }
  imageUrl(picture: Picture): string { return this.service.imageUrl(picture); }
  toggle(): void { this.playing ? this.stop() : this.start(); }
  restart(): void { this.index = 0; this.start(); }
  private start(): void {
    if (!this.pictures.length) return;
    this.stop();
    this.playing = true;
    this.slideshowTimer = setInterval(() => { this.index = (this.index + 1) % this.pictures.length; }, 3000);
  }
  private stop(): void { if (this.slideshowTimer) clearInterval(this.slideshowTimer); this.playing = false; }
}
