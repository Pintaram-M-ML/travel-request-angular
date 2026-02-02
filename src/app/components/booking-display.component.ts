import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './ui/card.component';
import { TravelRequest } from './mock-data';
import { format } from 'date-fns';

@Component({
  selector: 'app-booking-display',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './booking-display.component.html',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class BookingDisplayComponent {
  @Input() request!: TravelRequest;

  get hasBookingDetails(): boolean {
    return !!this.request?.bookingDetails;
  }

  get flightBooking() {
    return this.request?.bookingDetails?.flight;
  }

  get hotelBooking() {
    return this.request?.bookingDetails?.hotel;
  }

  get vehicleBooking() {
    return this.request?.bookingDetails?.vehicle;
  }

  get isRoundTrip(): boolean {
    return this.request?.tripType === 'round-trip';
  }

  formatDate(date: Date | string): string {
    if (!date) return 'Not set';
    const d = typeof date === 'string' ? new Date(date) : date;
    return format(d, 'MMM dd, yyyy');
  }

  formatDateTime(date: Date | string): string {
    if (!date) return 'Not set';
    const d = typeof date === 'string' ? new Date(date) : date;
    return format(d, 'MMM dd, HH:mm');
  }

  downloadFile(fileName: string): void {
    console.log(`Downloading ${fileName}`);
  }
}

