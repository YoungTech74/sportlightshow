import { Injectable } from '@angular/core';
import { Testimonial } from '../models/testimonial.model';

@Injectable({
  providedIn: 'root',
})
export class TestimonialService {
private readonly testimonials: Testimonial[] = [
  {
    id: '1',
    author: 'Chioma Okonkwo',
    role: 'Event Manager',
    company: 'Elite Events NG',
    quote: 'Our corporate dinner was a hit thanks to the performance. Professional, punctual, and absolutely hilarious.',
    rating: 5,
    imageUrl: 'assets/images/img12.jpg'
  },
  {
    id: '2',
    author: 'Tunde Bakare',
    role: 'CEO',
    company: 'TechFlow Ltd',
    quote: 'We\'ve hired many comedians for our annual retreat. This was by far the best – clean humor that had everyone laughing.',
    rating: 5,
    imageUrl: 'assets/images/img20.jpg'
  },
  {
    id: '3',
    author: 'Amaka Eze',
    role: 'Wedding Planner',
    company: 'Perfect Knot Events',
    quote: 'The wedding reception was unforgettable. Guests are still talking about the comedy set. Highly recommend!',
    rating: 5,
    imageUrl: 'assets/images/img11.jpg'
  },
  {
    id: '4',
    author: 'Ibrahim Musa',
    role: 'HR Director',
    company: 'First Bank',
    quote: 'Perfect blend of wit and relatability. Our staff bonding event was a huge success.',
    rating: 5,
    imageUrl: 'assets/images/img10.jpg'
  },
  {
    id: '5',
    author: 'Funke Adeyemi',
    role: 'Creative Director',
    company: 'Vibe Factory',
    quote: 'The energy, timing, and connection with the audience were top-notch. Exactly what our brand launch needed.',
    rating: 5,
    imageUrl: 'assets/images/img14.jpg'
  },
  {
    id: '6',
    author: 'Daniel Obi',
    role: 'Conference Organizer',
    company: 'NextGen Summit',
    quote: 'Kept the audience engaged from start to finish. A perfect ice-breaker for a serious conference.',
    rating: 5,
    imageUrl: 'assets/images/img16.jpg'
  },
  {
    id: '7',
    author: 'Aisha Bello',
    role: 'Event Host',
    company: 'Royal Banquet Hall',
    quote: 'Professional delivery with humor that cut across all age groups. Truly impressive performance.',
    rating: 5,
    imageUrl: 'assets/images/img18.jpg'
  },
  {
    id: '8',
    author: 'Samuel Okorie',
    role: 'Brand Manager',
    company: 'Spark Media',
    quote: 'The crowd response was amazing. Laughter all through the night. We’ll definitely book again.',
    rating: 5,
    imageUrl: 'assets/images/img15.jpg'
  },
  {
    id: '9',
    author: 'Blessing Uche',
    role: 'Birthday Celebrant',
    company: 'Wedding Ceremony',
    quote: 'My birthday party turned into a comedy show! Everyone loved it and asked for the contact.',
    rating: 5,
    imageUrl: 'assets/images/img13.jpg'
  },
  {
    id: '10',
    author: 'Mohammed Sadiq',
    role: 'Community Lead',
    company: 'Youth Connect NG',
    quote: 'Relatable jokes, great stage presence, and excellent crowd control. A fantastic experience overall.',
    rating: 5,
    imageUrl: 'assets/images/img17.jpg'
  }
];


  getFeaturedTestimonials(limit: number = 3): Testimonial[] {
    return this.testimonials.slice(0, limit);
  }
}
