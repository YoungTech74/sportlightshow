import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShowService } from '../../services/show.service';
import { Show } from '../../models/show.model';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shows',
  imports: [CommonModule],
  templateUrl: './shows.component.html',
  styleUrl: './shows.component.scss',
})
export class ShowsComponent {
  shows: Show[] = [];
  pastShows: Show[] = [];

  constructor(private showService: ShowService) {
    this.shows = this.showService.getUpcomingShows();
    this.pastShows = showService.getPastShows();
  }

  formatShowDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }

  showss = [
    {
      title: 'Laugh Night Abuja',
      date: 'March 15, 2026',
      venue: 'Transcorp Hilton, Abuja',
      image: 'assets/images/img1.jpg',
      description: 'An unforgettable night of premium comedy and laughter.'
    },
    {
      title: 'Comedy Madness',
      date: 'April 5, 2026',
      venue: 'Banquet Hall, Makurdi',
      image: 'assets/images/img2.jpg',
      description: 'Non-stop jokes, fun and vibes all night long.'
    },
    {
      title: 'Jokes on Fire',
      date: 'May 10, 2026',
      venue: 'Eko Hotel, Lagos',
      image: 'assets/images/img3.jpg',
      description: 'Top-tier comedy experience with special guests.'
    }
  ];

  readonly whatsAppPhone = '2348135871874';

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


  pastShows3 = [
  {
    title: 'Comedy Night Makurdi',
    date: 'December 10, 2025',
    venue: 'Aminu Isa Hall, Makurdi',
    image: 'assets/images/img4.jpg'
  },
  {
    title: 'Laugh Out Loud',
    date: 'October 22, 2025',
    venue: 'Banquet Hall, Gboko',
    image: 'assets/images/img5.jpg'
  },
  {
    title: 'Comedy Explosion',
    date: 'August 3, 2025',
    venue: 'Eko Hotel, Lagos',
    image: 'assets/images/img6.jpg'
  }
];

}
