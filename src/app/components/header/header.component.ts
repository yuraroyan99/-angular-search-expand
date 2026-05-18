import {
  Component,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { FilterPanelComponent } from '../filter-panel/filter-panel.component';
import { SearchStateService } from '../../core/search-state.service';

interface NavItem {
  label: string;
  icon: string; // SVG path data
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, FilterPanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  animations: [
    // Nav collapses out of the way while the search is expanded.
    trigger('navCollapse', [
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateX(12px)' })),
      ]),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(12px)' }),
        animate('260ms 80ms ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
      ]),
    ]),
  ],
})
export class HeaderComponent {
  private readonly state = inject(SearchStateService);

  readonly expanded$ = this.state.expanded$;

  readonly nav: NavItem[] = [
    { label: 'Documents', icon: 'M6 2h9l5 5v15H6V2Zm8 1.5V8h4.5L14 3.5Z' },
    { label: 'Tasks', icon: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z' },
    { label: 'Team', icon: 'M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.7 0-8 1.3-8 4v3h8Zm8 0c-.3 0-.7 0-1 .1 1.3.9 2 2.1 2 3.9v3h7v-3c0-2.7-5.3-4-8-4Z' },
    { label: 'Reports', icon: 'M5 9h3v11H5V9Zm6-5h3v16h-3V4Zm6 8h3v8h-3v-8Z' },
    { label: 'Calendar', icon: 'M7 2v2H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8v9H5v-9h14Z' },
  ];

  closeOnOverlay(): void {
    this.state.close();
  }
}
