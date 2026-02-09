import { Injectable } from '@angular/core';
import { GalleryItem } from '../models/gallery.model';

@Injectable({
  providedIn: 'root',
})
export class GalleryService {
  private readonly items: GalleryItem[] = [
    {
      id: '1',
      title: 'Lagos Arena Show',
      imageUrl: 'https://picsum.photos/seed/comedy1/800/600',
      category: 'Live Shows',
      caption: 'Sold-out night at the Arena.',
      date: '2025-12-01',
    },
    {
      id: '2',
      title: 'Corporate Gala',
      imageUrl: 'https://picsum.photos/seed/comedy2/800/600',
      category: 'Corporate',
      caption: 'Annual gala night.',
      date: '2025-11-20',
    },
    {
      id: '3',
      title: 'Abuja Laugh Fest',
      imageUrl: 'https://picsum.photos/seed/comedy3/800/600',
      category: 'Festivals',
      caption: 'Stage moment at Laugh Fest.',
      date: '2025-11-05',
    },
    {
      id: '4',
      title: 'Backstage',
      imageUrl: 'https://picsum.photos/seed/comedy4/800/600',
      category: 'Behind the Scenes',
      caption: 'Pre-show prep.',
      date: '2025-10-28',
    },
    {
      id: '5',
      title: 'Wedding Reception',
      imageUrl: 'https://picsum.photos/seed/comedy5/800/600',
      category: 'Private Events',
      caption: 'Wedding comedy set.',
      date: '2025-10-15',
    },
    {
      id: '6',
      title: 'TV Appearance',
      imageUrl: 'https://picsum.photos/seed/comedy6/800/600',
      category: 'Media',
      caption: 'Guest spot on late night.',
      date: '2025-10-01',
    },
  ];

  getGallery(): GalleryItem[] {
    return [...this.items];
  }

  getByCategory(category: string): GalleryItem[] {
    return this.items.filter((i) => i.category === category);
  }

  getCategories(): string[] {
    const set = new Set(this.items.map((i) => i.category).filter(Boolean));
    return Array.from(set) as string[];
  }
}
