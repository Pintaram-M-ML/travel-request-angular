import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';
import { TravelRequestDetailsComponent } from './travel-request-details.component';
import { TravelRequest, getPendingRequestsForManager } from './mock-data';
import { format } from 'date-fns';

@Component({
  selector: 'app-manager-dashboard',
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
          Back to Pending Requests
        </button>
        <app-travel-request-details
          [requestId]="selectedRequestId"
          [userRole]="'manager'"
          (closeDetails)="backToList()"
        ></app-travel-request-details>
      </div>
    } @else {
    <div class="space-y-6">
      <!-- Header -->
      <div appCard class="bg-white rounded-lg shadow-sm border">
        <div class="p-6">
          <div class="flex items-center gap-2 text-[#003366] text-lg font-semibold mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
            Pending Approvals
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="relative flex-1 max-w-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input
                  type="text"
                  placeholder="Search by employee, client, or request ID..."
                  [(ngModel)]="searchTerm"
                  class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-sm text-gray-500">
                Total Pending: {{ requests.length }}
              </div>
              @if (requests.length > 0) {
                <span class="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-800 border border-orange-200 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Needs Action
                </span>
              }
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
                No pending travel requests require your approval.
              } @else {
                No requests match your search criteria.
              }
            </div>
          </div>
        } @else {
          @for (request of filteredRequests; track request.id) {
            <div appCard class="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow border-l-4 border-l-orange-400">
              <div class="p-6">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <div class="flex items-center gap-3 mb-3">
                      <h3 class="text-lg font-medium text-[#003366]">{{ request.id }}</h3>
                      <span class="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-800 border border-orange-200 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        Pending Approval
                      </span>
                      <span class="px-2 py-1 text-xs rounded-full border border-gray-200 bg-gray-50">
                        {{ request.travelType === 'international' ? 'International' : 'Domestic' }}
                      </span>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      <div class="flex items-center gap-2 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-400"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
                        <span class="text-gray-500">Employee:</span>
                        <span class="font-medium">{{ request.employeeName }}</span>
                      </div>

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
                    </div>

                    <div class="flex items-center gap-4 mb-4">
                      <div class="flex flex-wrap gap-2">
                        @for (option of request.travelOptions; track option) {
                          <span class="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                            {{ option.replace('-', ' ') }}
                          </span>
                        }
                      </div>
                      <div class="text-sm text-gray-500">
                        Submitted: {{ formatDateFull(request.submittedAt) }}
                      </div>
                    </div>

                    @if (request.clientBillable) {
                      <span class="px-2 py-1 text-xs rounded-full bg-green-50 text-green-700 border border-green-200">
                        Client Billable
                      </span>
                    }
                  </div>

                  <button
                    appButton
                    class="ml-4 bg-[#007BFF] hover:bg-[#0056B3] text-white px-4 py-2 rounded-md"
                    (click)="viewDetails(request.id)"
                  >
                    Review & Approve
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
export class ManagerDashboardComponent {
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
    return getPendingRequestsForManager('2'); // Manager ID 2
  }

  get filteredRequests(): TravelRequest[] {
    return this.requests.filter(request =>
      request.employeeName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.clientName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      request.id.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  formatDate(date: Date): string {
    return format(date, 'MMM dd');
  }

  formatDateFull(date: Date): string {
    return format(date, 'MMM dd, yyyy');
  }
}

