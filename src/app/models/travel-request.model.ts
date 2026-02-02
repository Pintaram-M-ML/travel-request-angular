export type UserRole = 'employee' | 'manager' | 'admin' | 'finance';

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
}

export interface TravelRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  email: string;
  status: 'pending' | 'pending-manager' | 'manager-approved' | 'manager-rejected' | 'admin-processing' | 'approved' | 'booked' | 'completed';
  travelType: 'domestic' | 'international';
  purpose: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  estimatedCost: number;
  createdAt: string;
  updatedAt: string;
  managerApprovalDate?: string;
  managerComments?: string;
  adminProcessingDate?: string;
  adminComments?: string;
  financeApprovalDate?: string;
  financeComments?: string;
  bookingDetails?: {
    flight?: FlightBooking;
    hotel?: HotelBooking;
    vehicle?: VehicleBooking;
  };
  documents?: Document[];
  notes?: string;
}

export interface FlightBooking {
  airline: string;
  flightNumber: string;
  departureAirport: string;
  arrivalAirport: string;
  departureTime: string;
  arrivalTime: string;
  class: 'economy' | 'business' | 'first';
  cost: number;
  bookingReference?: string;
}

export interface HotelBooking {
  hotelName: string;
  address: string;
  checkInDate: string;
  checkOutDate: string;
  roomType: string;
  cost: number;
  bookingReference?: string;
}

export interface VehicleBooking {
  type: 'rental' | 'taxi' | 'company-car';
  provider?: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate?: string;
  cost: number;
  bookingReference?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  url: string;
}

