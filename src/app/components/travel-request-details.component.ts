import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';
import { BookingManagementComponent, BookingData } from './booking-management.component';
import { BookingDisplayComponent } from './booking-display.component';
import { TravelRequest, getRequestById, updateRequestStatus } from './mock-data';
import { format } from 'date-fns';

@Component({
  selector: 'app-travel-request-details',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent, BookingManagementComponent, BookingDisplayComponent],
  templateUrl: './travel-request-details.component.html',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class TravelRequestDetailsComponent implements OnInit {
  @Input() requestId: string = '';
  @Input() userRole: 'employee' | 'manager' | 'admin' = 'employee';
  @Output() closeDetails = new EventEmitter<void>();

  request: TravelRequest | undefined;
  comments = '';
  isProcessing = false;

  // Booking Management
  showBookingForm = false;

  ngOnInit(): void {
    this.loadRequest();
  }

  loadRequest(): void {
    this.request = getRequestById(this.requestId);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'manager-approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'manager-rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'admin-processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'booked': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return 'Pending Manager Approval';
      case 'manager-approved': return 'Approved - Ready for Booking';
      case 'manager-rejected': return 'Rejected by Manager';
      case 'admin-processing': return 'Being Processed by Admin';
      case 'booked': return 'Booking Complete';
      default: return status;
    }
  }

  getOptionName(option: string): string {
    const names: Record<string, string> = {
      'flight': 'Flight Booking',
      'hotel': 'Hotel Accommodation',
      'company-vehicle': 'Company Vehicle',
      'self-vehicle': 'Self Vehicle'
    };
    return names[option] || option.replace('-', ' ');
  }

  formatDate(date: Date): string {
    return format(date, 'MMM dd');
  }

  formatDateFull(date: Date): string {
    return format(date, 'MMM dd, yyyy');
  }

  formatDateTime(date: Date): string {
    return format(date, "PPP 'at' HH:mm");
  }

  handleApprove(): void {
    this.isProcessing = true;
    setTimeout(() => {
      updateRequestStatus(this.requestId, 'manager-approved', this.comments);
      this.isProcessing = false;
      this.closeDetails.emit();
    }, 1000);
  }

  handleReject(): void {
    this.isProcessing = true;
    setTimeout(() => {
      updateRequestStatus(this.requestId, 'manager-rejected', this.comments);
      this.isProcessing = false;
      this.closeDetails.emit();
    }, 1000);
  }

  handleStartBooking(): void {
    this.isProcessing = true;
    setTimeout(() => {
      updateRequestStatus(this.requestId, 'admin-processing', this.comments);
      this.isProcessing = false;
      this.loadRequest(); // Reload to show updated status
    }, 1000);
  }

  handleBookingSave(bookingData: BookingData): void {
    this.isProcessing = true;
    // Simulate saving booking details
    setTimeout(() => {
      console.log('Booking Data:', bookingData);
      // Update status to booked
      updateRequestStatus(this.requestId, 'booked', 'Booking completed');
      this.isProcessing = false;
      this.loadRequest();
      this.showBookingForm = false;
    }, 1500);
  }
}

