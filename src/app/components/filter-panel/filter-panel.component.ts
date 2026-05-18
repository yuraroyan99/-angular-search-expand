import {
  Component,
  Input,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';
import { SearchStateService } from '../../core/search-state.service';

interface Filters {
  type: string;
  category: string;
  status: 'active' | 'archived' | 'all';
  date: string;
  tags: { important: boolean; mine: boolean; shared: boolean };
}

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.scss',
  animations: [
    // Drop-down expansion of the filter panel.
    trigger('drop', [
      transition(':enter', [
        style({ height: 0, opacity: 0, transform: 'translateY(-8px)' }),
        animate(
          '300ms cubic-bezier(0.25, 0.8, 0.25, 1)',
          style({ height: '*', opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
      transition(':leave', [
        animate(
          '220ms ease-in',
          style({ height: 0, opacity: 0, transform: 'translateY(-8px)' })
        ),
      ]),
    ]),
  ],
})
export class FilterPanelComponent {
  private readonly state = inject(SearchStateService);

  /** Controlled by the header / search-bar focus state. */
  @Input() open = false;

  readonly types = ['All types', 'Document', 'Task', 'Person', 'Project'];
  readonly categories = ['Any category', 'Finance', 'Legal', 'HR', 'Engineering'];

  filters: Filters = {
    type: 'All types',
    category: 'Any category',
    status: 'active',
    date: '',
    tags: { important: false, mine: true, shared: false },
  };

  reset(): void {
    this.filters = {
      type: 'All types',
      category: 'Any category',
      status: 'active',
      date: '',
      tags: { important: false, mine: false, shared: false },
    };
  }

  apply(): void {
    // (filters would be emitted/queried here) — then collapse the panel.
    this.state.close();
  }
}
