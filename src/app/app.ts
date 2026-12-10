import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet, Scroll } from '@angular/router';
import { MascotaDepuracion } from './shared/mascota-depuracion/mascota-depuracion';
import { SiteFooter } from './shared/site-footer/site-footer';
import { SiteHeader } from './shared/site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter, MascotaDepuracion],
  host: { '(click)': 'animateClick($event)' },
  template: `
    <a class="skip-link" href="#contenido" (click)="$event.preventDefault(); content.focus()">Ir al contenido</a>
    <app-site-header />
    <main #content id="contenido" tabindex="-1"><router-outlet /></main>
    @if (lastSuccessfulNavigation()) { <app-site-footer /> }
    <app-mascota-depuracion />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly reducedMotion = this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)');
  protected readonly lastSuccessfulNavigation = this.router.lastSuccessfulNavigation;
  private navigationAnimation?: Animation;
  private clickAnimation?: Animation;

  constructor() {
    inject(ViewportScroller).setOffset(() => [
      0, (this.document.querySelector('app-site-header')?.getBoundingClientRect().height ?? 0) + 20,
    ]);

    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof Scroll) this.animateNavigation(event);
    });
    inject(DestroyRef).onDestroy(() => {
      this.navigationAnimation?.cancel();
      this.clickAnimation?.cancel();
    });
  }

  protected animateClick(event: MouseEvent): void {
    if (this.reducedMotion?.matches || !(event.target instanceof Element)) return;
    const control = event.target.closest('button:enabled, a[href], summary');
    if (!control?.animate) return;

    this.clickAnimation?.cancel();
    this.clickAnimation = control.animate([
      { scale: '1' },
      { scale: '.94', offset: .3 },
      { scale: '1' },
    ], { duration: 220, easing: 'ease-out' });
  }

  private animateNavigation(event: Scroll): void {
    this.navigationAnimation?.cancel();
    if (this.reducedMotion?.matches) return;

    const section = event.anchor && !event.position ? this.document.getElementById(event.anchor) : null;
    const target = section ?? this.document.getElementById('contenido');
    if (!target?.animate) return;

    const frames = section
      ? [{ opacity: .68, translate: '0 9px' }, { opacity: 1, translate: '0 0' }]
      : [{ opacity: .62 }, { opacity: 1 }];
    this.navigationAnimation = target.animate(frames, { duration: 440, easing: 'cubic-bezier(.22, .61, .36, 1)' });
  }
}
