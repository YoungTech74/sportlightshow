import { Injectable } from '@angular/core';

export interface ContactRequest {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

const WHATSAPP_PHONE = '2348135871874';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  /** Builds the WhatsApp URL with pre-filled contact message (frontend-only, no API). */
  getWhatsAppContactUrl(data: ContactRequest): string {
    const lines = [
      `Hi! My name is ${data.name}.`,
      `Email: ${data.email}`,
    ];
    if (data.subject?.trim()) lines.push(`Subject: ${data.subject.trim()}`);
    lines.push('');
    lines.push(data.message);
    const text = lines.join('\n');
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  }
}
