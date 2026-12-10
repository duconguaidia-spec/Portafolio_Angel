import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'code' | 'database' | 'chip' | 'tools' | 'pin' | 'mail' | 'layers' | 'globe' |
  'terminal' | 'search' | 'copy' | 'phone' | 'message' | 'close' | 'arrow-up' | 'arrow-right' | 'external-link';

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
        @case ('terminal') { <rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m7 9 3 3-3 3m6 0h4" /> }
        @case ('search') { <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4.5 4.5" /> }
        @case ('copy') { <rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /> }
        @case ('phone') { <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-1.4 2a12 12 0 0 1-7.6-7.6L9 8z" /> }
        @case ('message') { <path d="M20.5 11.5a8.5 8.5 0 0 1-12 7.7L4 20l.8-4.5a8.5 8.5 0 1 1 15.7-4Z" /><path d="M8 11.5h8m-8 3h5" /> }
        @case ('close') { <path d="m6 6 12 12M18 6 6 18" /> }
        @case ('arrow-up') { <path d="M12 20V4m-6 6 6-6 6 6" /> }
        @case ('arrow-right') { <path d="M4 12h16m-6-6 6 6-6 6" /> }
        @case ('external-link') { <path d="M13 5h6v6m0-6-9 9M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" /> }
      }
    </svg>
  `,
  styles: `:host { display: inline-flex; width: 1.25em; height: 1.25em; flex-shrink: 0; } svg { width: 100%; height: 100%; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
}
