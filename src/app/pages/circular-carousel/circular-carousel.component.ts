import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-circular-carousel',
  imports: [CommonModule, RouterLink],
  templateUrl: './circular-carousel.component.html',
  styleUrl: './circular-carousel.component.scss',
})
export class CircularCarouselComponent implements OnInit {
  activeIndex = 0;
  items = [
    { src: 'assets/images/img1.jpg', alt: 'Comedy Show 1' },
    { src: 'assets/images/img2.jpg', alt: 'Comedy Show 2' },
    { src: 'assets/images/img3.jpg', alt: 'Comedy Show 3' },
    { src: 'assets/images/img4.jpg', alt: 'Comedy Show 4' },
    { src: 'assets/images/img5.jpg', alt: 'Comedy Show 5' },
  ];
  currentIndex = 0;
  gapAngle = 40;
  translateZ = 400;

  ngOnInit(): void {
    this.updateTranslateZ();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateTranslateZ();
  }

  private updateTranslateZ(): void {
    if (typeof window === 'undefined') return;
    const w = window.innerWidth;
    // Tighter circle on mobile so center + left + right (3 images) fit in viewport
    if (w <= 480) {
      this.translateZ = 115;
      this.gapAngle = 70;
    } else if (w <= 767) {
      this.translateZ = 180;
      this.gapAngle = 70;
    } else {
      this.translateZ = 400;
    }
  }

  get rotation(): string {
    return `rotateY(${-this.currentIndex * this.gapAngle}deg)`;
  }

  setIndex(i: number): void {
    this.currentIndex = i;
  }
}
