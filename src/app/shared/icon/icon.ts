import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'code' | 'database' | 'chip' | 'tools' | 'pin' | 'mail' | 'layers' | 'globe';

@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      @switch (name()) {
        @case ('code') { <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" /> }
        @case ('database') {
          <ellipse cx="12" cy="5.5" rx="8" ry="3" />
          <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        }
        @case ('chip') {
          <rect x="6" y="6" width="12" height="12" rx="2" /><rect x="10" y="10" width="4" height="4" rx=".5" />
          <path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
        }
        @case ('tools') {
          <path d="M14.5 6.5 18 3a5 5 0 0 0-6.1 6.1L4 17a2.1 2.1 0 0 0 3 3l7.9-7.9A5 5 0 0 0 21 6l-3.5 3.5z" />
        }
        @case ('pin') {
          <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" />
        }
        @case ('mail') { <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /> }
        @case ('layers') { <path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5" /> }
        @case ('globe') { <circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /> }
      }
    </svg>
  `,
  styles: `:host { display: inline-flex; width: 1.25em; height: 1.25em; flex-shrink: 0; } svg { width: 100%; height: 100%; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
}
