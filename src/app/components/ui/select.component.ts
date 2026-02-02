import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ],
  template: `
    <select
      [disabled]="disabled"
      [value]="value"
      (change)="onChange($event)"
      (blur)="onTouched()"
      class="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      [class]="className"
    >
      <option *ngIf="placeholder" value="" disabled selected>{{ placeholder }}</option>
      <ng-content></ng-content>
    </select>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SelectComponent implements ControlValueAccessor {
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() className = '';

  value = '';
  private onChangeCallback: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  onChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.value = select.value;
    this.onChangeCallback(this.value);
  }

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}

