import { Component, Input, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cn } from '../../../lib/utils';

@Component({
  selector: '[appCard]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card"'
  }
})
export class CardComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn(
      'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border',
      this.className
    );
  }
}

@Component({
  selector: '[appCardHeader]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-header"'
  }
})
export class CardHeaderComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn(
      '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
      this.className
    );
  }
}

@Component({
  selector: '[appCardTitle]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-title"'
  }
})
export class CardTitleComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn('leading-none', this.className);
  }
}

@Component({
  selector: '[appCardDescription]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-description"'
  }
})
export class CardDescriptionComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn('text-muted-foreground', this.className);
  }
}

@Component({
  selector: '[appCardContent]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-content"'
  }
})
export class CardContentComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn('px-6 [&:last-child]:pb-6', this.className);
  }
}

@Component({
  selector: '[appCardFooter]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-footer"'
  }
})
export class CardFooterComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn('flex items-center px-6 pb-6 [.border-t]:pt-6', this.className);
  }
}

@Component({
  selector: '[appCardAction]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"card-action"'
  }
})
export class CardActionComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn(
      'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
      this.className
    );
  }
}

