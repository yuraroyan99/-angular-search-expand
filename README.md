# Angular — Animated Expanding Search Bar

Test task: build & implement an animated search-row expansion in Angular, split
into components with interaction between them. Header designed for **414px
(mobile)** and **1440px (desktop)**.

## Run

```bash
npm install
npm start          # → http://localhost:4200
```

## Behaviour

- Header bar (logo · nav · search · settings · notifications · avatar).
- Click the **search icon** (or focus the field) → the search row **expands
  with an animation**, the nav/actions slide away, and the **filter panel
  drops down** beneath the header.
- Click the overlay or the search icon again to collapse.
- Responsive: at ≤768px the layout collapses to the **414px mobile** header
  (logo + full-width search + avatar); at ≥769px it is the **1440px desktop**
  header with full navigation.

## Architecture

Standalone components, one folder each, with separate `.ts` / `.html` / `.scss`:

```
src/app/
├── core/
│   └── search-state.service.ts     # shared RxJS state (component interaction)
├── components/
│   ├── header/                     # blue app bar, hosts search + panel
│   ├── search-bar/                 # the expanding input (@angular/animations)
│   └── filter-panel/               # drop-down filter form (@angular/animations)
├── app.component.*                 # shell + demo page
```

`SearchStateService` (a `BehaviorSubject`-based store) decouples the
components: `SearchBarComponent` pushes focus/query state, while
`HeaderComponent` and `FilterPanelComponent` react to it.

## Animations

- **Search expand**: width + radius transition (`@expand` trigger,
  `cubic-bezier(0.25,0.8,0.25,1)`, 320ms).
- **Filter panel**: height/opacity/translate `:enter` / `:leave` (300ms / 220ms).
- **Nav collapse**: fade + slide when search takes over the bar.

Built with Angular 17 standalone APIs and `provideAnimations()`.
