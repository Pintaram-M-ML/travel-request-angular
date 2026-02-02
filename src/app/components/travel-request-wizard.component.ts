
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { format } from 'date-fns';

export type TravelType = 'domestic' | 'international';
export type TravelOption = 'flight' | 'hotel' | 'company-vehicle' | 'self-vehicle';

export type TripType = 'one-way' | 'round-trip' | 'multi-city';

export interface TravelRequestData {
  travelType: TravelType;
  travelOptions: TravelOption[];
  clientBillable: boolean;
  travellerName: string;
  approverName: string;
  clientName: string;
  clientAddress: string;
  travelStartDate: Date | null;
  travelEndDate: Date | null;
  timeZone: string;
  raiseOnBehalfOf: string;
  mealAllowance: boolean;
  frequentFlyerNumber: string;
  seatPreference: string;
  selfAccommodation: boolean;
  notesToAdmin: string;
  // Flight details
  tripType: TripType;
  leavingFrom: string;
  goingTo: string;
  departureDateTime: Date | null;
  returnDateTime: Date | null;
  // Upload
  uploadedFiles: File[];
}

interface Step {
  id: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-travel-request-wizard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './travel-request-wizard.component.html',
  styles: [`
    :host { display: block; }
  `]
})
export class TravelRequestWizardComponent {
  @Output() onComplete = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();

  currentStep = 1;
  optionalFieldsOpen = false;

  steps: Step[] = [
    { id: 1, title: 'Travel Type', description: 'Select who this is for and travel type' },
    { id: 2, title: 'Travel Options', description: 'Choose your travel needs' },
    { id: 3, title: 'Travel Details', description: 'Fill in travel information' },
    { id: 4, title: 'Review & Submit', description: 'Review and submit request' }
  ];

  travelData: TravelRequestData = {
    travelType: 'domestic',
    travelOptions: [],
    clientBillable: false,
    travellerName: '',
    approverName: '',
    clientName: '',
    clientAddress: '',
    travelStartDate: null,
    travelEndDate: null,
    timeZone: '',
    raiseOnBehalfOf: '',
    mealAllowance: false,
    frequentFlyerNumber: '',
    seatPreference: '',
    selfAccommodation: false,
    notesToAdmin: '',
    tripType: 'one-way',
    leavingFrom: '',
    goingTo: '',
    departureDateTime: null,
    returnDateTime: null,
    uploadedFiles: []
  };

  tripTypeOptions = [
    { value: 'one-way', label: 'One Way' },
    { value: 'round-trip', label: 'Round Trip' },
    { value: 'multi-city', label: 'Multi-City' }
  ];

  isDragOver = false;

  raiseOnBehalfOptions = [
    { value: 'self', label: 'Self (My own travel)' },
    { value: 'colleague', label: 'Colleague' },
    { value: 'team-member', label: 'Team Member' },
    { value: 'client', label: 'Client' },
    { value: 'vendor', label: 'Vendor/Partner' },
    { value: 'other', label: 'Other' }
  ];

  travelOptionsList = [
    { id: 'flight' as TravelOption, title: 'Flight Booking', description: 'Book air travel for your trip', icon: 'plane' },
    { id: 'hotel' as TravelOption, title: 'Hotel Accommodation', description: 'Reserve hotel rooms for your stay', icon: 'building' },
    { id: 'company-vehicle' as TravelOption, title: 'Company Vehicle', description: 'Use company-provided transportation', icon: 'truck' },
    { id: 'self-vehicle' as TravelOption, title: 'Self Vehicle', description: 'Use your personal vehicle with reimbursement', icon: 'user-check' }
  ];

  sampleEmployees = ['John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 'David Wilson'];
  sampleApprovers = ['Manager - Alice Cooper', 'Director - Bob Taylor', 'VP - Carol White', 'CEO - David Black'];
  timeZones = [
    'UTC-08:00 (Pacific Time)', 'UTC-07:00 (Mountain Time)', 'UTC-06:00 (Central Time)',
    'UTC-05:00 (Eastern Time)', 'UTC+00:00 (London)', 'UTC+01:00 (Central Europe)',
    'UTC+05:30 (India)', 'UTC+08:00 (China)', 'UTC+09:00 (Japan)'
  ];

  get progress(): number {
    return (this.currentStep / this.steps.length) * 100;
  }

  get isTravelTypeDisabled(): boolean {
    return !this.travelData.raiseOnBehalfOf;
  }

  validateCurrentStep(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.travelData.raiseOnBehalfOf !== '' && !!this.travelData.travelType;
      case 2:
        return this.travelData.travelOptions.length > 0;
      case 3:
        return (
          this.travelData.travellerName.trim() !== '' &&
          this.travelData.approverName.trim() !== '' &&
          this.travelData.clientName.trim() !== '' &&
          this.travelData.clientAddress.trim() !== '' &&
          this.travelData.travelStartDate !== null &&
          this.travelData.travelEndDate !== null &&
          this.travelData.timeZone.trim() !== ''
        );
      default:
        return true;
    }
  }

  onStartDateChange(value: string): void {
    this.travelData.travelStartDate = value ? new Date(value) : null;
  }

  onEndDateChange(value: string): void {
    this.travelData.travelEndDate = value ? new Date(value) : null;
  }

  onDepartureDateTimeChange(value: string): void {
    this.travelData.departureDateTime = value ? new Date(value) : null;
  }

  onReturnDateTimeChange(value: string): void {
    this.travelData.returnDateTime = value ? new Date(value) : null;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(files);
    }
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(input.files);
    }
  }

  handleFiles(files: FileList): void {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (allowedTypes.includes(file.type) && file.size <= maxSize) {
        this.travelData.uploadedFiles.push(file);
      }
    }
  }

  removeFile(index: number): void {
    this.travelData.uploadedFiles.splice(index, 1);
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  get missingFields(): string[] {
    const missing: string[] = [];
    if (!this.travelData.raiseOnBehalfOf) missing.push('Raise Travel on Behalf of');
    if (!this.travelData.travelType) missing.push('Travel Type');
    if (this.travelData.travelOptions.length === 0) missing.push('At least one travel option must be selected');
    if (!this.travelData.travellerName.trim()) missing.push('Traveller Name');
    if (!this.travelData.approverName.trim()) missing.push('Approver Name');
    if (!this.travelData.clientName.trim()) missing.push('Client Name');
    if (!this.travelData.clientAddress.trim()) missing.push('Client Address');
    if (!this.travelData.travelStartDate) missing.push('Travel Start Date');
    if (!this.travelData.travelEndDate) missing.push('Travel End Date');
    if (!this.travelData.timeZone.trim()) missing.push('Time Zone');
    return missing;
  }

  get isFormValid(): boolean {
    return this.missingFields.length === 0;
  }

  handleNext(): void {
    if (this.validateCurrentStep() && this.currentStep < this.steps.length) {
      this.currentStep++;
    }
  }

  handlePrevious(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  goToStep(stepNumber: number): void {
    this.currentStep = stepNumber;
  }

  selectTravelType(type: TravelType): void {
    if (!this.isTravelTypeDisabled) {
      this.travelData.travelType = type;
    }
  }

  toggleTravelOption(optionId: TravelOption): void {
    const index = this.travelData.travelOptions.indexOf(optionId);
    if (index === -1) {
      this.travelData.travelOptions.push(optionId);
    } else {
      this.travelData.travelOptions.splice(index, 1);
    }
  }

  isOptionSelected(optionId: TravelOption): boolean {
    return this.travelData.travelOptions.includes(optionId);
  }

  formatDate(date: Date | null): string {
    return date ? format(date, 'MMM dd, yyyy') : '';
  }

  formatDateRange(): string {
    if (this.travelData.travelStartDate && this.travelData.travelEndDate) {
      return `${format(this.travelData.travelStartDate, 'MMM dd')} - ${format(this.travelData.travelEndDate, 'MMM dd, yyyy')}`;
    }
    return 'Dates not set';
  }

  getOptionTitle(optionId: TravelOption): string {
    const option = this.travelOptionsList.find(o => o.id === optionId);
    return option?.title || optionId;
  }

  getRaiseOnBehalfLabel(): string {
    const option = this.raiseOnBehalfOptions.find(o => o.value === this.travelData.raiseOnBehalfOf);
    return option?.label || '';
  }

  submitRequest(): void {
    if (this.isFormValid) {
      console.log('Submitting travel request:', this.travelData);
      this.onComplete.emit();
    }
  }
}

