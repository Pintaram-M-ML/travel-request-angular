import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cva, type VariantProps } from 'class-variance-authority';

const alertVariants = cva(
  'relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground',
        destructive: 'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

type AlertVariants = VariantProps<typeof alertVariants>;

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="alertVariants({ variant })">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AlertComponent {
  @Input() variant: AlertVariants['variant'] = 'default';
  
  alertVariants = alertVariants;
}

@Component({
  selector: 'app-alert-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h5 class="mb-1 font-medium leading-none tracking-tight">
      <ng-content></ng-content>
    </h5>
  `
})
export class AlertTitleComponent {}

@Component({
  selector: 'app-alert-description',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-sm [&_p]:leading-relaxed">
      <ng-content></ng-content>
    </div>
  `
})
export class AlertDescriptionComponent {}

