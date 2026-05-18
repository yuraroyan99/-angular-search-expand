import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * Shared state so the SearchBar, Header and FilterPanel components stay in sync
 * without being tightly coupled. The SearchBar pushes focus/query changes here;
 * the Header reacts to collapse its nav; the FilterPanel reacts to open/close.
 */
@Injectable({ providedIn: 'root' })
export class SearchStateService {
  private readonly _expanded = new BehaviorSubject<boolean>(false);
  private readonly _query = new BehaviorSubject<string>('');

  /** True while the search bar is focused/expanded (filter panel visible). */
  readonly expanded$ = this._expanded.asObservable();
  readonly query$ = this._query.asObservable();

  open(): void {
    this._expanded.next(true);
  }

  close(): void {
    this._expanded.next(false);
  }

  setQuery(value: string): void {
    this._query.next(value);
  }

  get isExpanded(): boolean {
    return this._expanded.value;
  }
}
