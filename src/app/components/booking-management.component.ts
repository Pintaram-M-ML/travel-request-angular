import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';
import { TravelRequest } from './mock-data';

export interface FlightBookingDetails {
  airline: string;
  flightNumber: string;
  departureAirport: string;
  arrivalAirport: string;
  departureTime: string;
  ticketPrice: number;
  currency: string;
  returnAirline: string;
  returnFlightNumber: string;
  returnDepartureTime: string;
  returnTicketPrice: number;
  returnCurrency: string;
  additionalDetails: string;
  documents: {
    tickets: File[];
    invoices: File[];
  };
  assignedTo: string;
}

export interface HotelBookingDetails {
  hotelName: string;
  hotelAddress: string;
  checkInDate: string;
  checkOutDate: string;
  totalAmount: number;
  currency: string;
  documents: {
    vouchers: File[];
    invoices: File[];
  };
  assignedTo: string;
}

export interface VehicleBookingDetails {
  pickupLocation: string;
  dropLocation: string;
  pickupTime: string;
  dropTime: string;
  driverName: string;
  driverContact: string;
  vehicleNumber: string;
  totalAmount: number;
  currency: string;
  documents: {
    vouchers: File[];
    invoices: File[];
  };
  assignedTo: string;
}

export interface BookingData {
  flight?: FlightBookingDetails;
  hotel?: HotelBookingDetails;
  vehicle?: VehicleBookingDetails;
}

@Component({
  selector: 'app-booking-management',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent],
  templateUrl: './booking-management.component.html',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class BookingManagementComponent implements OnInit {
  @Input() request!: TravelRequest;
  @Input() isProcessing = false;
  @Output() save = new EventEmitter<BookingData>();

  activeTab: 'flight' | 'hotel' | 'vehicle' = 'flight';
  selectedAdmin = '';

  adminUsers = [
    { id: '1', name: 'Admin User 1', department: 'Travel Desk', email: 'admin1@company.com' },
    { id: '2', name: 'Admin User 2', department: 'Travel Desk', email: 'admin2@company.com' },
    { id: '3', name: 'Admin User 3', department: 'Operations', email: 'admin3@company.com' }
  ];

  flightDetails: FlightBookingDetails = {
    airline: '',
    flightNumber: '',
    departureAirport: '',
    arrivalAirport: '',
    departureTime: '',
    ticketPrice: 0,
    currency: 'USD',
    returnAirline: '',
    returnFlightNumber: '',
    returnDepartureTime: '',
    returnTicketPrice: 0,
    returnCurrency: 'USD',
    additionalDetails: '',
    documents: { tickets: [], invoices: [] },
    assignedTo: ''
  };

  hotelDetails: HotelBookingDetails = {
    hotelName: '',
    hotelAddress: '',
    checkInDate: '',
    checkOutDate: '',
    totalAmount: 0,
    currency: 'USD',
    documents: { vouchers: [], invoices: [] },
    assignedTo: ''
  };

  vehicleDetails: VehicleBookingDetails = {
    pickupLocation: '',
    dropLocation: '',
    pickupTime: '',
    dropTime: '',
    driverName: '',
    driverContact: '',
    vehicleNumber: '',
    totalAmount: 0,
    currency: 'USD',
    documents: { vouchers: [], invoices: [] },
    assignedTo: ''
  };

  ngOnInit(): void {
    this.initializeActiveTab();
    this.initializeFromRequest();
  }

  private initializeActiveTab(): void {
    if (this.request?.travelOptions?.includes('company-vehicle') || 
        this.request?.travelOptions?.includes('self-vehicle')) {
      this.activeTab = 'vehicle';
    } else if (this.request?.travelOptions?.includes('flight')) {
      this.activeTab = 'flight';
    } else if (this.request?.travelOptions?.includes('hotel')) {
      this.activeTab = 'hotel';
    }
  }

  private initializeFromRequest(): void {
    if (this.request) {
      this.flightDetails.departureAirport = this.request.departureCity || '';
      this.flightDetails.arrivalAirport = this.request.arrivalCity || '';
      this.hotelDetails.hotelAddress = this.request.clientAddress || '';
    }
  }

  get hasFlight(): boolean {
    return this.request?.travelOptions?.includes('flight') || false;
  }

  get hasHotel(): boolean {
    return this.request?.travelOptions?.includes('hotel') || false;
  }

  get hasVehicle(): boolean {
    return this.request?.travelOptions?.includes('company-vehicle') ||
           this.request?.travelOptions?.includes('self-vehicle') || false;
  }

  get isRoundTrip(): boolean {
    return this.request?.tripType === 'round-trip';
  }

  get totalTabs(): number {
    return [this.hasFlight, this.hasHotel, this.hasVehicle].filter(Boolean).length;
  }

  handleFileUpload(section: 'flight' | 'hotel' | 'vehicle', type: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    const newFiles = Array.from(input.files);

    if (section === 'flight') {
      if (type === 'tickets') {
        this.flightDetails.documents.tickets = [...this.flightDetails.documents.tickets, ...newFiles];
      } else if (type === 'invoices') {
        this.flightDetails.documents.invoices = [...this.flightDetails.documents.invoices, ...newFiles];
      }
    } else if (section === 'hotel') {
      if (type === 'vouchers') {
        this.hotelDetails.documents.vouchers = [...this.hotelDetails.documents.vouchers, ...newFiles];
      } else if (type === 'invoices') {
        this.hotelDetails.documents.invoices = [...this.hotelDetails.documents.invoices, ...newFiles];
      }
    } else if (section === 'vehicle') {
      if (type === 'vouchers') {
        this.vehicleDetails.documents.vouchers = [...this.vehicleDetails.documents.vouchers, ...newFiles];
      } else if (type === 'invoices') {
        this.vehicleDetails.documents.invoices = [...this.vehicleDetails.documents.invoices, ...newFiles];
      }
    }
  }

  removeFile(section: 'flight' | 'hotel' | 'vehicle', type: string, index: number): void {
    if (section === 'flight') {
      if (type === 'tickets') {
        this.flightDetails.documents.tickets = this.flightDetails.documents.tickets.filter((_, i) => i !== index);
      } else if (type === 'invoices') {
        this.flightDetails.documents.invoices = this.flightDetails.documents.invoices.filter((_, i) => i !== index);
      }
    } else if (section === 'hotel') {
      if (type === 'vouchers') {
        this.hotelDetails.documents.vouchers = this.hotelDetails.documents.vouchers.filter((_, i) => i !== index);
      } else if (type === 'invoices') {
        this.hotelDetails.documents.invoices = this.hotelDetails.documents.invoices.filter((_, i) => i !== index);
      }
    } else if (section === 'vehicle') {
      if (type === 'vouchers') {
        this.vehicleDetails.documents.vouchers = this.vehicleDetails.documents.vouchers.filter((_, i) => i !== index);
      } else if (type === 'invoices') {
        this.vehicleDetails.documents.invoices = this.vehicleDetails.documents.invoices.filter((_, i) => i !== index);
      }
    }
  }

  handleAssignRequest(section: 'flight' | 'hotel' | 'vehicle'): void {
    if (!this.selectedAdmin) {
      console.error('Please select an admin to assign the request to');
      return;
    }
    const admin = this.adminUsers.find(a => a.id === this.selectedAdmin);
    if (admin) {
      console.log(`${section} booking assigned to ${admin.name} (${admin.department})`);
      if (section === 'flight') this.flightDetails.assignedTo = this.selectedAdmin;
      if (section === 'hotel') this.hotelDetails.assignedTo = this.selectedAdmin;
      if (section === 'vehicle') this.vehicleDetails.assignedTo = this.selectedAdmin;
      this.selectedAdmin = '';
    }
  }

  isFormValid(): boolean {
    let valid = true;
    if (this.hasFlight) {
      valid = valid && !!this.flightDetails.airline && !!this.flightDetails.flightNumber;
    }
    if (this.hasHotel) {
      valid = valid && !!this.hotelDetails.hotelName;
    }
    if (this.hasVehicle) {
      valid = valid && !!this.vehicleDetails.driverName;
    }
    return valid;
  }

  handleSave(): void {
    const bookingData: BookingData = {};
    if (this.hasFlight) bookingData.flight = this.flightDetails;
    if (this.hasHotel) bookingData.hotel = this.hotelDetails;
    if (this.hasVehicle) bookingData.vehicle = this.vehicleDetails;
    this.save.emit(bookingData);
  }
}

