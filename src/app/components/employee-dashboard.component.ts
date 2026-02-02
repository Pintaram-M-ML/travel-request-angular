import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';
import { TravelRequestDetailsComponent } from './travel-request-details.component';
import { TravelRequest, getRequestsByEmployee } from './mock-data';
import { format } from 'date-fns';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, ButtonComponent, TravelRequestDetailsComponent],
  template: `
    <!-- Show details view when a request is selected -->
    @if (selectedRequestId) {
      <div>
        <button
          appButton
          variant="outline"
          (click)="backToList()"
          class="mb-6"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          Back to My Requests
        </button>
        <app-travel-request-details
          [requestId]="selectedRequestId"
          [userRole]="'employee'"
          (closeDetails)="backToList()"
        ></app-travel-request-details>
      </div>
    } @else {
    <div class="space-y-6">
      <!-- Header -->
      <div appCard class="bg-white rounded-lg shadow-sm border">
        <div class="p-6">
          <div class="flex items-center gap-2 text-[#003366] text-lg font-semibold mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            My Travel Requests
          </div>
          <div class="flex items-center gap-4">
            <div class="relative flex-1 max-w-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="text"
                placeholder="Search by client, traveler, or request ID..."
                [(ngModel)]="searchTerm"
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-500">
              <span>Total: {{ requests.length }}</span>
              <span>|</span>
              <span>Filtered: {{ filteredRequests.length }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Request Cards -->
      <div class="grid grid-cols-1 gap-4">
        @if (filteredRequests.length === 0) {
          <div appCard class="bg-white rounded-lg shadow-sm border">
            <div class="py-12 text-center text-gray-500">
              @if (requests.length === 0) {
                You haven't submitted any travel requests yet.
              } @else {
                No requests match your search criteria.
              }
            </div>
          </div>
        } @else {
          @for (request of filteredRequests; track request.id) {
            <div appCard class="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              <div class="p-6">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <div class="flex items-center gap-3 mb-3">
                      <h3 class="text-lg font-medium text-[#003366]">{{ request.id }}</h3>
                      <span [class]="'px-2 py-1 text-xs rounded-full border ' + getStatusColor(request.status)">
                        {{ getStatusLabel(request.status) }}
                      </span>
                      <span class="px-2 py-1 text-xs rounded-full border border-gray-200 bg-gray-50">
                        {{ request.travelType === 'international' ? 'International' : 'Domestic' }}
                      </span>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      <div class="flex items-center gap-2 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-400"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        <span class="text-gray-500">Client:</span>
                        <span>{{ request.clientName }}</span>
                      </div>

                      <div class="flex items-center gap-2 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-400"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                        <span class="text-gray-500">Travel:</span>
                        <span>{{ formatDate(request.travelStartDate) }} - {{ formatDateFull(request.travelEndDate) }}</span>
                      </div>

                      <div class="flex items-center gap-2 text-sm">
                        <span class="text-gray-500">Submitted:</span>
                        <span>{{ formatDateFull(request.submittedAt) }}</span>
                      </div>
                    </div>

                    <div class="flex flex-wrap gap-2 mb-4">
                      @for (option of request.travelOptions; track option) {
                        <span class="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                          {{ option.replace('-', ' ') }}
                        </span>
                      }
                    </div>
                  </div>

                  <button
                    appButton
                    variant="outline"
                    size="sm"
                    class="ml-4"
                    (click)="viewDetails(request.id)"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          }
        }
      </div>
    </div>
    }
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class EmployeeDashboardComponent {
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
    if (!this.currentUser) return [];
    return getRequestsByEmployee(this.currentUser.id);
  }

  get filteredRequests(): TravelRequest[] {
    return this.requests.filter(request =>
      request.clientName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.travellerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.id.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'manager-approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'manager-rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'admin-processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'booked': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return 'Pending Approval';
      case 'manager-approved': return 'Approved';
      case 'manager-rejected': return 'Rejected';
      case 'admin-processing': return 'Being Processed';
      case 'booked': return 'Booked';
      case 'completed': return 'Completed';
      default: return status;
    }
  }

  formatDate(date: Date): string {
    return format(date, 'MMM dd');
  }

  formatDateFull(date: Date): string {
    return format(date, 'MMM dd, yyyy');
  }
}

