import {
  Component,
  ElementRef,
  ViewChild,
  inject,
  DestroyRef,
  ChangeDetectorRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { SearchStateService } from '../../core/search-state.service';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  animations: [
    // Animated expand/collapse of the search field (width + opacity).
    trigger('expand', [
      state(
        'collapsed',
        style({ width: '44px', borderRadius: '22px' })
      ),
      state(
        'expanded',
        style({ width: '100%', borderRadius: '8px' })
      ),
      transition('collapsed <=> expanded', [
        animate('320ms cubic-bezier(0.25, 0.8, 0.25, 1)'),
      ]),
    ]),
  ],
})
export class SearchBarComponent {
  private readonly state = inject(SearchStateService);

  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('input') private input?: ElementRef<HTMLInputElement>;

  expanded = false;
  query = '';

  constructor() {
    // Keep the bar in sync when the panel is closed elsewhere
    // (overlay click, Esc, "Apply filters", header, etc.).
    this.state.expanded$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((open) => {
        this.expanded = open;
        if (!open && this.query) {
          this.query = '';
          this.state.setQuery('');
        }
        this.cdr.markForCheck();
      });
  }

  toggle(): void {
    this.expanded ? this.collapse() : this.open();
  }

  open(): void {
    this.expanded = true;
    this.state.open();
    // focus after the field has visibly started expanding
    setTimeout(() => this.input?.nativeElement.focus(), 60);
  }

  collapse(): void {
    this.expanded = false;
    this.state.close();
  }

  onInput(value: string): void {
    this.query = value;
    this.state.setQuery(value);
  }

  clear(): void {
    this.query = '';
    this.state.setQuery('');
    this.input?.nativeElement.focus();
  }
}
