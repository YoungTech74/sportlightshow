import { Injectable } from '@angular/core';
import { Video } from '../models/video.model';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private readonly videos: Video[] = [
    {
      id: '1',
      title: 'Best of 2025 – Live at the Arena',
      description: 'Highlights from the sold-out arena show.',
      thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '12:34',
      views: '1.2M',
      publishedAt: '2025-12-01',
    },
    {
      id: '2',
      title: 'Routine: Life in Lagos',
      description: 'Everyday Lagos life through a comedian\'s eyes.',
      thumbnailUrl: 'https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg',
      embedUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
      duration: '8:45',
      views: '890K',
      publishedAt: '2025-11-15',
    },
    {
      id: '3',
      title: 'Corporate Event Highlights',
      description: 'Snippets from corporate gigs and private events.',
      thumbnailUrl: 'https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg',
      embedUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
      duration: '6:20',
      views: '456K',
      publishedAt: '2025-10-20',
    },
    {
      id: '4',
      title: 'Wedding Reception Set',
      description: 'Clean, crowd-pleasing comedy from a wedding gig.',
      thumbnailUrl: 'https://img.youtube.com/vi/kJQP7kiw5Fk/mqdefault.jpg',
      embedUrl: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
      duration: '9:15',
      views: '320K',
      publishedAt: '2025-09-12',
    },
    {
      id: '5',
      title: 'Open Mic Night – Raw Cuts',
      description: 'Unfiltered stand-up from a local open mic.',
      thumbnailUrl: 'https://img.youtube.com/vi/y6120QOlsfU/mqdefault.jpg',
      embedUrl: 'https://www.youtube.com/embed/y6120QOlsfU',
      duration: '7:40',
      views: '198K',
      publishedAt: '2025-08-05',
    },
  ];

  getVideos(): Video[] {
    return [...this.videos];
  }

  getFeaturedVideo(): Video | undefined {
    return this.videos[0];
  }

  getVideoById(id: string): Video | undefined {
    return this.videos.find((v) => v.id === id);
  }
}
