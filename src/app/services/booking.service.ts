import { Injectable } from '@angular/core';

export interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  venue?: string;
  message?: string;
}

const WHATSAPP_PHONE = '2348135871874';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  /** Builds the WhatsApp URL with pre-filled booking details (frontend-only, no API). */
  getWhatsAppBookingUrl(data: BookingRequest): string {
    const lines = [
      'Hi! I\'d like to book you for an event.',
      '',
      '*Booking details*',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Event type: ${data.eventType}`,
      `Event date: ${data.eventDate}`,
    ];
    if (data.venue?.trim()) lines.push(`Venue/Location: ${data.venue.trim()}`);
    if (data.message?.trim()) lines.push(`Additional details: ${data.message.trim()}`);
    const text = lines.join('\n');
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  }
}
