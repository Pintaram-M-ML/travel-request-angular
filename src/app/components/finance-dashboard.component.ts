import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { TravelRequest, mockTravelRequests } from './mock-data';

interface DocumentInfo {
  id: string;
  name: string;
  type: 'passport' | 'visa';
  uploadDate: string;
  size: string;
  status: 'verified' | 'pending' | 'expired';
  request: TravelRequest;
}

@Component({
  selector: 'app-finance-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent],
  templateUrl: './finance-dashboard.component.html',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FinanceDashboardComponent {
  searchTerm = '';

  get internationalRequests(): TravelRequest[] {
    return mockTravelRequests.filter(r => r.travelType === 'international');
  }

  getDocumentsForRequest(request: TravelRequest): DocumentInfo[] {
    const docs: DocumentInfo[] = [];

    // Add passport document
    docs.push({
      id: `${request.id}-passport`,
      name: `${request.employeeName.replace(' ', '_')}_Passport.pdf`,
      type: 'passport',
      uploadDate: request.submittedAt.toISOString().split('T')[0],
      size: '2.4 MB',
      status: Math.random() > 0.3 ? 'verified' : 'pending',
      request
    });

    // Add visa document (80% chance)
    if (Math.random() > 0.2) {
      docs.push({
        id: `${request.id}-visa`,
        name: `${request.employeeName.replace(' ', '_')}_Visa.pdf`,
        type: 'visa',
        uploadDate: request.submittedAt.toISOString().split('T')[0],
        size: '1.8 MB',
        status: Math.random() > 0.4 ? 'verified' : 'pending',
        request
      });
    }

    return docs;
  }

  get allDocuments(): DocumentInfo[] {
    return this.internationalRequests.flatMap(request =>
      this.getDocumentsForRequest(request)
    );
  }

  get filteredDocuments(): DocumentInfo[] {
    return this.allDocuments.filter(item => {
      const matchesSearch =
        item.request.employeeName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.request.arrivalCity.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.request.id.toLowerCase().includes(this.searchTerm.toLowerCase());

      return matchesSearch;
    });
  }

  handleDownload(doc: DocumentInfo): void {
    console.log(`Downloading ${doc.name}`);
    alert(`Downloading ${doc.name}`);
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'manager-approved':
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'manager-rejected':
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return 'Pending';
      case 'manager-approved': return 'Approved';
      case 'manager-rejected': return 'Rejected';
      case 'admin-processing': return 'Processing';
      case 'booked': return 'Booked';
      case 'completed': return 'Completed';
      default: return status;
    }
  }
}

