import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MotionPreference } from './shared/motion/motion-preference';
import { SiteHeader } from './shared/site-header/site-header';
import { SiteFooter } from './shared/site-footer/site-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  host: { '[class.motion-paused]': 'motion.paused()' },
  template: `
    <a class="skip-link" href="#contenido" (click)="$event.preventDefault(); content.focus()">Ir al contenido</a>
    <app-site-header />
    <main #content id="contenido" tabindex="-1"><router-outlet /></main>
    <app-site-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly motion = inject(MotionPreference);

  constructor() {
    const document = inject(DOCUMENT);
    inject(ViewportScroller).setOffset(() => [
      0, (document.querySelector('app-site-header')?.getBoundingClientRect().height ?? 0) + 20,
    ]);
  }
}
