import { Injectable } from '@angular/core';
import { Show } from '../models/show.model';

@Injectable({
  providedIn: 'root',
})
export class ShowService {
  private readonly shows: Show[] = [
    {
      id: '1',
      title: 'Lagos Comedy Night',
      venue: 'Eko Hotels & Suites',
      city: 'Lagos',
      date: '2026-03-15',
      time: '8:00 PM',
      imgUrl: 'assets/images/img1.jpg',
      ticketUrl: 'https://example.com/tickets/lagos',
      description: 'A night of non-stop laughter with Africa\'s finest comedians.',
    },
    {
      id: '2',
      title: 'Abuja Laugh Fest',
      venue: 'Transcorp Hilton',
      city: 'Abuja',
      date: '2026-04-02',
      time: '7:30 PM',
      imgUrl: 'assets/images/img2.jpg',
      ticketUrl: 'https://example.com/tickets/abuja',
      description: 'The biggest comedy festival in the capital.',
    },
    {
      id: '3',
      title: 'Port Harcourt Comedy Jam',
      venue: 'Hotel Presidential',
      city: 'Port Harcourt',
      date: '2026-04-20',
      time: '9:00 PM',
      imgUrl: 'assets/images/img3.jpg',
      description: 'Oil city gets a dose of laughter.',
    },
    {
      id: '4',
      title: 'Ibadan Stand-Up Special',
      venue: 'Ventura Mall',
      city: 'Ibadan',
      date: '2026-05-10',
      time: '6:00 PM',
      imgUrl: 'assets/images/img4.jpg',
      ticketUrl: 'https://example.com/tickets/ibadan',
      description: 'An intimate evening of stand-up comedy.',
    },
  ];

  private readonly pastShows: Show[] = [
  {
    id: '1',
    title: 'Comedy Night Makurdi',
    date: 'December 10, 2025',
    venue: 'Aminu Isa Hall, Makurdi',
    city: 'Lagos',
    time: '8:00 PM',
    imgUrl: 'assets/images/img4.jpg',
    description: 'A night of non-stop laughter with Africa\'s finest comedians.',
  },
  {
    id: '2',
    title: 'Laugh Out Loud',
    date: 'October 22, 2025',
    venue: 'Banquet Hall, Gboko',
    city: 'Lagos',
    time: '8:00 PM',
    imgUrl: 'assets/images/img5.jpg',
    description: 'A night of non-stop laughter with Africa\'s finest comedians.',
  },
  {
    id: '3',
    title: 'Comedy Explosion',
    date: 'August 3, 2025',
    venue: 'Eko Hotel, Lagos',
    city: 'Lagos',
    time: '8:00 PM',
    imgUrl: 'assets/images/img6.jpg',
    description: 'A night of non-stop laughter with Africa\'s finest comedians.',
  }
];

  getUpcomingShows(limit?: number): Show[] {
    const sorted = [...this.shows].sort((b, a) => a.date.localeCompare(b.date));
    return limit ? sorted.slice(0, limit) : sorted;
  }

  getPastShows(limit?: number): Show[]{
    const sorted = [...this.pastShows].sort((b, a) => a.date.localeCompare(b.date));
    return limit ? sorted.slice(0, limit) : sorted;
  }

}
