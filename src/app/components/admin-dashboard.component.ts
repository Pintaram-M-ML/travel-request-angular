import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';
import { TravelRequestDetailsComponent } from './travel-request-details.component';
import { TravelRequest, getRequestsForAdmin } from './mock-data';
import { format } from 'date-fns';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent, TravelRequestDetailsComponent],
  templateUrl: './admin-dashboard.component.html',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AdminDashboardComponent {
  @Input() currentUser: any;

  searchTerm = '';
  selectedRequestId: string | null = null;

  viewDetails(requestId: string): void {
    this.selectedRequestId = requestId;
  }

  backToList(): void {
    this.selectedRequestId = null;
  }

  get requests(): TravelRequest[] {
    return getRequestsForAdmin();
  }

  get filteredRequests(): TravelRequest[] {
    return this.requests.filter(request =>
      request.employeeName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.clientName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.id.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get readyCount(): number {
    return this.requests.filter(r => r.status === 'manager-approved').length;
  }

  get processingCount(): number {
    return this.requests.filter(r => r.status === 'admin-processing').length;
  }

  get companyVehicleCount(): number {
    return this.requests.filter(r => r.travelOptions.includes('company-vehicle')).length;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'manager-approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'admin-processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'manager-approved': return 'Ready for Booking';
      case 'admin-processing': return 'Processing';
      default: return status;
    }
  }

  getOptionIcon(option: string): string {
    switch (option) {
      case 'flight': return 'plane';
      case 'hotel': return 'building';
      case 'company-vehicle': return 'truck';
      case 'self-vehicle': return 'car';
      default: return 'plane';
    }
  }

  formatDate(date: Date): string {
    return format(date, 'MMM dd');
  }

  formatDateFull(date: Date): string {
    return format(date, 'MMM dd, yyyy');
  }
}

