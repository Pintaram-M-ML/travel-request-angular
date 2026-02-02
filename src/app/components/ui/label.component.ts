import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label
      [for]="htmlFor"
      class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      [class]="className"
    >
      <ng-content></ng-content>
    </label>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class LabelComponent {
  @Input() htmlFor = '';
  @Input() className = '';
}

