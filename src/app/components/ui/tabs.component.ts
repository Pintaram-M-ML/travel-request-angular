import { Component, Input, Output, EventEmitter, HostBinding, ContentChildren, QueryList, AfterContentInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cn } from '../../../lib/utils';

@Component({
  selector: '[appTabsContent]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content *ngIf="isActive"></ng-content>',
  host: {
    '[attr.data-slot]': '"tabs-content"'
  }
})
export class TabsContentComponent {
  @Input() value: string = '';
  @Input() className: string = '';
  isActive: boolean = false;

  @HostBinding('class')
  get classes(): string {
    return cn('flex-1 outline-none', this.className);
  }
}

@Component({
  selector: '[appTabsTrigger]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"tabs-trigger"',
    '(click)': 'onClick()'
  }
})
export class TabsTriggerComponent {
  @Input() value: string = '';
  @Input() className: string = '';
  @Output() triggerClick = new EventEmitter<string>();
  isActive: boolean = false;

  @HostBinding('class')
  get classes(): string {
    return cn(
      'data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
      this.className
    );
  }

  @HostBinding('attr.data-state')
  get dataState(): string {
    return this.isActive ? 'active' : 'inactive';
  }

  onClick() {
    this.triggerClick.emit(this.value);
  }
}

@Component({
  selector: '[appTabsList]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"tabs-list"'
  }
})
export class TabsListComponent {
  @Input() className: string = '';

  @HostBinding('class')
  get classes(): string {
    return cn(
      'bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex',
      this.className
    );
  }
}

@Component({
  selector: '[appTabs]',
  standalone: true,
  imports: [CommonModule],
  template: '<ng-content></ng-content>',
  host: {
    '[attr.data-slot]': '"tabs"'
  }
})
export class TabsComponent implements AfterContentInit {
  @Input() defaultValue: string = '';
  @Input() className: string = '';
  @Output() valueChange = new EventEmitter<string>();

  @ContentChildren(TabsTriggerComponent, { descendants: true }) triggers!: QueryList<TabsTriggerComponent>;
  @ContentChildren(TabsContentComponent, { descendants: true }) contents!: QueryList<TabsContentComponent>;

  private _value: string = '';

  @Input()
  set value(val: string) {
    this._value = val;
    this.updateActiveStates();
  }

  get value(): string {
    return this._value;
  }

  @HostBinding('class')
  get classes(): string {
    return cn('flex flex-col gap-2', this.className);
  }

  ngAfterContentInit() {
    if (!this._value && this.defaultValue) {
      this._value = this.defaultValue;
    }
    
    this.updateActiveStates();

    // Subscribe to trigger clicks
    this.triggers.forEach(trigger => {
      trigger.triggerClick.subscribe(value => {
        this.value = value;
        this.valueChange.emit(value);
      });
    });
  }

  private updateActiveStates() {
    if (this.triggers) {
      this.triggers.forEach(trigger => {
        trigger.isActive = trigger.value === this._value;
      });
    }
    
    if (this.contents) {
      this.contents.forEach(content => {
        content.isActive = content.value === this._value;
      });
    }
  }
}

