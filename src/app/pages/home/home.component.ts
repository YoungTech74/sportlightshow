import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { ShowService } from '../../services/show.service';
import { VideoService } from '../../services/video.service';
import { TestimonialService } from '../../services/testimonial.service';
import { GalleryService } from '../../services/gallery.service';
import { Show } from '../../models/show.model';
import { Video } from '../../models/video.model';
import { Testimonial } from '../../models/testimonial.model';
import { GalleryItem } from '../../models/gallery.model';
import { CommonModule } from '@angular/common';
import { CircularCarouselComponent } from "../circular-carousel/circular-carousel.component";

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, CircularCarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly sanitizer = inject(DomSanitizer);

  upcomingShows: Show[] = [];
  pastShows: Show[] = [];
  featuredVideo: Video | undefined;
  testimonials: Testimonial[] = [];
  carouselItems: GalleryItem[] = [];

    activeIndex = 2;
    readonly whatsAppPhone = '2348135871874';

  constructor(
    private showService: ShowService,
    private videoService: VideoService,
    private testimonialService: TestimonialService,
    private galleryService: GalleryService
  ) {
    this.upcomingShows = this.showService.getUpcomingShows(3);
    this.pastShows = showService.getPastShows();
    this.featuredVideo = this.videoService.getFeaturedVideo();
    this.testimonials = this.testimonialService.getFeaturedTestimonials(3);
    this.carouselItems = this.galleryService.getGallery();
  }

  getCarouselItemStyle(index: number): { transform: string } {
    const count = this.carouselItems.length;
    const angle = (360 / count) * index;
    return { transform: `rotate(${angle}deg) translateY(-180px) rotate(${-angle}deg)` };
  }

  bookNow(): void {
    Swal.fire({
      icon: 'success',
      title: 'Booking Request',
      text: 'Redirecting to WhatsApp...',
      confirmButtonColor: '#ffc107',
    }).then(() => {
      window.open('https://wa.me/2348135871874', '_blank');
    });
  }

  formatShowDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  safeEmbedUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

carouselImages = [
  { src: 'assets/images/img1.jpg', alt: 'Comedy 1' },
  { src: 'assets/images/img2.jpg', alt: 'Comedy 2' },
  { src: 'assets/images/img3.jpg', alt: 'Comedy 3' },
  { src: 'assets/images/img4.jpg', alt: 'Comedy 4' },
  { src: 'assets/images/img5.jpg', alt: 'Comedy 5' },
];

nextImage() {
  this.activeIndex = (this.activeIndex + 1) % this.carouselImages.length;
}

prevImage() {
  this.activeIndex =
    (this.activeIndex - 1 + this.carouselImages.length) %
    this.carouselImages.length;
}

/**
 * Circular queue positioning
 */
getTransform(index: number): string {
  const total = this.carouselImages.length;

  // normalize index into circular queue
  let position = index - this.activeIndex;
  if (position < 0) position += total;

  const center = Math.floor(total / 2);

  // shift so center item is active
  position -= center;

  const x = position * 220;
  const y = Math.abs(position) * 20;
  const rotate = position * 4;
  const scale = position === 0 ? 1.05 : 0.9;

  return `
    translate(${x}px, ${y}px)
    rotate(${rotate}deg)
    scale(${scale})
  `;
}

getZIndex(index: number): number {
  const total = this.carouselImages.length;
  let position = index - this.activeIndex;
  if (position < 0) position += total;
  return total - position;
}

getOpacity(index: number): number {
  const total = this.carouselImages.length;
  let position = index - this.activeIndex;
  if (position < 0) position += total;
  return position > 3 ? 0 : 1;
}


  viewDetails(show: any) {
    Swal.fire({
      title: show.title,
      html: `
        <p><strong>Date:</strong> ${show.date}</p>
        <p><strong>Venue:</strong> ${show.venue}</p>
        <p>${show.description || ''}</p>
      `,
      imageUrl: show.imgUrl,
      imageWidth: 300,
      background: '#111',
      color: '#fff',
      confirmButtonColor: '#ffc107'
    });
  }

  getTicket(show: any): void {
    Swal.fire({
      icon: 'question',
      title: 'Get Ticket',
      text: 'You will be redirected to WhatsApp to request tickets. Continue?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#ffc107',
      cancelButtonColor: '#6c757d',
      background: '#111',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        const text = `Hi! I'd like to get tickets for *${show.title}*.\nDate: ${show.date}\nVenue: ${show.venue}`;
        const url = `https://wa.me/${this.whatsAppPhone}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
      }
    });
  }

}
