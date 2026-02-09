import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TestimonialService } from '../../services/testimonial.service';
import { Testimonial } from '../../models/testimonial.model';
import { CircularCarouselComponent } from "../circular-carousel/circular-carousel.component";

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [];

  constructor(private testimonialService: TestimonialService) {
    this.testimonials = this.testimonialService.getFeaturedTestimonials(9);
  }
}
