import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TravelRequest } from '../models/travel-request.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private travelRequestsSubject = new BehaviorSubject<TravelRequest[]>(this.getInitialMockData());
  public travelRequests$: Observable<TravelRequest[]> = this.travelRequestsSubject.asObservable();

  getTravelRequests(): TravelRequest[] {
    return this.travelRequestsSubject.value;
  }

  getTravelRequestById(id: string): TravelRequest | undefined {
    return this.travelRequestsSubject.value.find(req => req.id === id);
  }

  updateRequestStatus(id: string, status: TravelRequest['status'], comments?: string): boolean {
    const requests = this.travelRequestsSubject.value;
    const index = requests.findIndex(req => req.id === id);
    
    if (index === -1) return false;

    const updatedRequest = { ...requests[index], status, updatedAt: new Date().toISOString() };
    
    if (status === 'manager-approved' || status === 'manager-rejected') {
      updatedRequest.managerApprovalDate = new Date().toISOString();
      updatedRequest.managerComments = comments;
    } else if (status === 'admin-processing' || status === 'approved') {
      updatedRequest.adminProcessingDate = new Date().toISOString();
      updatedRequest.adminComments = comments;
    }

    const updatedRequests = [...requests];
    updatedRequests[index] = updatedRequest;
    this.travelRequestsSubject.next(updatedRequests);
    
    return true;
  }

  addTravelRequest(request: Omit<TravelRequest, 'id' | 'createdAt' | 'updatedAt'>): TravelRequest {
    const newRequest: TravelRequest = {
      ...request,
      id: `TR${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const requests = this.travelRequestsSubject.value;
    this.travelRequestsSubject.next([...requests, newRequest]);
    
    return newRequest;
  }

  private getInitialMockData(): TravelRequest[] {
    return [
      {
        id: 'TR001',
        employeeId: '1',
        employeeName: 'Sarah Johnson',
        department: 'Marketing',
        email: 'sarah.johnson@company.com',
        status: 'pending-manager',
        travelType: 'domestic',
        purpose: 'Client Meeting',
        destination: 'New York, NY',
        departureDate: '2024-02-15',
        returnDate: '2024-02-17',
        estimatedCost: 1500,
        createdAt: '2024-01-20T10:00:00Z',
        updatedAt: '2024-01-20T10:00:00Z',
        notes: 'Meeting with potential client to discuss Q1 marketing strategy'
      },
      {
        id: 'TR002',
        employeeId: '2',
        employeeName: 'Michael Chen',
        department: 'Engineering',
        email: 'michael.chen@company.com',
        status: 'manager-approved',
        travelType: 'international',
        purpose: 'Conference',
        destination: 'London, UK',
        departureDate: '2024-03-01',
        returnDate: '2024-03-05',
        estimatedCost: 3500,
        createdAt: '2024-01-18T14:30:00Z',
        updatedAt: '2024-01-22T09:15:00Z',
        managerApprovalDate: '2024-01-22T09:15:00Z',
        managerComments: 'Approved. This conference is important for our tech stack decisions.',
        notes: 'Attending TechWorld Conference 2024'
      },
      {
        id: 'TR003',
        employeeId: '3',
        employeeName: 'Emily Rodriguez',
        department: 'Sales',
        email: 'emily.rodriguez@company.com',
        status: 'approved',
        travelType: 'domestic',
        purpose: 'Sales Meeting',
        destination: 'Chicago, IL',
        departureDate: '2024-02-20',
        returnDate: '2024-02-22',
        estimatedCost: 1200,
        createdAt: '2024-01-15T11:00:00Z',
        updatedAt: '2024-01-25T16:45:00Z',
        managerApprovalDate: '2024-01-20T10:30:00Z',
        managerComments: 'Approved',
        adminProcessingDate: '2024-01-25T16:45:00Z',
        adminComments: 'All bookings confirmed',
        bookingDetails: {
          flight: {
            airline: 'United Airlines',
            flightNumber: 'UA1234',
            departureAirport: 'SFO',
            arrivalAirport: 'ORD',
            departureTime: '2024-02-20T08:00:00Z',
            arrivalTime: '2024-02-20T14:00:00Z',
            class: 'economy',
            cost: 450,
            bookingReference: 'UA123456'
          },
          hotel: {
            hotelName: 'Hilton Chicago',
            address: '720 S Michigan Ave, Chicago, IL 60605',
            checkInDate: '2024-02-20',
            checkOutDate: '2024-02-22',
            roomType: 'Standard King',
            cost: 600,
            bookingReference: 'HIL789012'
          }
        }
      }
    ];
  }
}

