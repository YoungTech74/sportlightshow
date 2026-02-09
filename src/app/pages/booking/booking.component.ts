import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss',
})
export class BookingComponent {
  form: FormGroup;

  eventTypes = [
    'Corporate event',
    'Wedding / Reception',
    'Birthday party',
    'Festival / Live show',
    'Private party',
    'Other',
  ];

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      eventType: ['', Validators.required],
      eventDate: ['', Validators.required],
      venue: [''],
      message: [''],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    Swal.fire({
      icon: 'question',
      title: 'Confirm',
      text: "Your message/request will be submitted via WhatsApp and we'll get back to you within 24 hrs. Is this okay by you?",
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#ffc107',
      cancelButtonColor: '#6c757d',
    }).then((result) => {
      if (result.isConfirmed) {
        const url = this.bookingService.getWhatsAppBookingUrl(this.form.value);
        window.open(url, '_blank');
        this.form.reset();
      }
    });
  }

  openWhatsApp(): void {
    window.open('https://wa.me/2348135871874', '_blank');
  }
}
