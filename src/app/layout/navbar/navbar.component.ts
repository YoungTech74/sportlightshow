import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  @ViewChild('navbarCollapse') navbarCollapse!: ElementRef<HTMLDivElement>;
  @ViewChild('navbarToggler') navbarToggler!: ElementRef<HTMLButtonElement>;

  closeNav(): void {
    const collapseEl = this.navbarCollapse?.nativeElement;
    const togglerEl = this.navbarToggler?.nativeElement;
    if (collapseEl?.classList.contains('show')) {
      collapseEl.classList.remove('show');
      togglerEl?.classList.add('collapsed');
      togglerEl?.setAttribute('aria-expanded', 'false');
    }
  }
}
