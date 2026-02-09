import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryService } from '../../services/gallery.service';
import { GalleryItem } from '../../models/gallery.model';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  gallery: GalleryItem[] = [];
  selectedCategory: string | null = null;
  categories: string[] = [];

  constructor(private galleryService: GalleryService) {
    this.gallery = this.galleryService.getGallery();
    this.categories = this.galleryService.getCategories();
  }

  get filteredGallery(): GalleryItem[] {
    if (!this.selectedCategory) return this.gallery;
    return this.galleryService.getByCategory(this.selectedCategory);
  }

  setCategory(cat: string | null): void {
    this.selectedCategory = cat;
  }
}
