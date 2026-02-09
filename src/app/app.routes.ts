import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'shows',
    loadComponent: () => import('./pages/shows/shows.component').then((m) => m.ShowsComponent),
  },
  {
    path: 'videos',
    loadComponent: () => import('./pages/videos/videos.component').then((m) => m.VideosComponent),
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery.component').then((m) => m.GalleryComponent),
  },
  {
    path: 'testimonials',
    loadComponent: () =>
      import('./pages/testimonials/testimonials.component').then((m) => m.TestimonialsComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'booking',
    loadComponent: () => import('./pages/booking/booking.component').then((m) => m.BookingComponent),
  },
  { path: '**', redirectTo: '' },
];
