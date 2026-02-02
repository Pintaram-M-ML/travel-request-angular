import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardComponent } from './ui/card.component';
import { ButtonComponent } from './ui/button.component';

@Component({
  selector: 'app-travel-request-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CardComponent, ButtonComponent],
  template: `
    <div class="container mx-auto p-6 max-w-4xl">
      <div appCard class="bg-white rounded-lg shadow-sm border">
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-6">Travel Request Form</h2>

          <form [formGroup]="travelForm" (ngSubmit)="onSubmit()">
            <div class="space-y-6">
              <!-- Personal Information -->
              <div class="space-y-4">
                <h3 class="text-lg font-semibold">Personal Information</h3>

                <div class="grid gap-4 md:grid-cols-2">
                  <div>
                    <label class="block text-sm font-medium mb-2">Employee Name</label>
                    <input
                      type="text"
                      formControlName="employeeName"
                      class="w-full px-3 py-2 border rounded-md"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium mb-2">Department</label>
                    <input
                      type="text"
                      formControlName="department"
                      class="w-full px-3 py-2 border rounded-md"
                      placeholder="Enter department"
                    />
                  </div>
                </div>
              </div>

              <!-- Travel Details -->
              <div class="space-y-4">
                <h3 class="text-lg font-semibold">Travel Details</h3>

                <div class="grid gap-4 md:grid-cols-2">
                  <div>
                    <label class="block text-sm font-medium mb-2">Destination</label>
                    <input
                      type="text"
                      formControlName="destination"
                      class="w-full px-3 py-2 border rounded-md"
                      placeholder="Enter destination"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium mb-2">Purpose</label>
                    <input
                      type="text"
                      formControlName="purpose"
                      class="w-full px-3 py-2 border rounded-md"
                      placeholder="Purpose of travel"
                    />
                  </div>
                </div>

                <div class="grid gap-4 md:grid-cols-2">
                  <div>
                    <label class="block text-sm font-medium mb-2">Start Date</label>
                    <input
                      type="date"
                      formControlName="startDate"
                      class="w-full px-3 py-2 border rounded-md"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium mb-2">End Date</label>
                    <input
                      type="date"
                      formControlName="endDate"
                      class="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                </div>
              </div>

              <!-- Budget -->
              <div>
                <label class="block text-sm font-medium mb-2">Estimated Budget</label>
                <input
                  type="number"
                  formControlName="estimatedBudget"
                  class="w-full px-3 py-2 border rounded-md"
                  placeholder="Enter estimated budget"
                />
              </div>

              <!-- Actions -->
              <div class="flex gap-4 justify-end">
                <button appButton type="button" variant="outline">Cancel</button>
                <button appButton type="submit" [disabled]="!travelForm.valid">Submit Request</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class TravelRequestFormComponent {
  travelForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.travelForm = this.fb.group({
      employeeName: ['', Validators.required],
      department: ['', Validators.required],
      destination: ['', Validators.required],
      purpose: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      estimatedBudget: ['', [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    if (this.travelForm.valid) {
      console.log('Form submitted:', this.travelForm.value);
    }
  }
}

