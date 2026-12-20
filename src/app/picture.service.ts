import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Picture } from './picture';

@Injectable({ providedIn: 'root' })
export class PictureService {
  private readonly http = inject(HttpClient);

  getPictures(): Observable<Picture[]> {
    return this.http.get<Picture[]>('/images/images.json');
  }

  imageUrl(picture: Picture): string {
    return `/thumbnails/${picture.name}`;
  }
}
