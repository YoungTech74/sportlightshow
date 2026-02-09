import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly milestones = [
    { year: '2025', title: 'Laugh Fest Headliner', desc: 'Headlined Abuja Laugh Fest.' },
    { year: '2022', title: 'Arena Show', desc: 'Sold-out headline show at the Arena.' },
    { year: '2020', title: 'TV Appearance', desc: 'Guest spot on a national comedy show.' },
    { year: '2018', title: 'First Stand-Up Set', desc: 'Debuted at a local open mic in Lagos.' },
  ];

  readonly pressQuotes = [
    { quote: 'One of the most relatable voices in Nigerian comedy.', source: 'Comedy Weekly' },
    { quote: 'Clean, sharp, and consistently funny.', source: 'Event Magazine' },
  ];
}
