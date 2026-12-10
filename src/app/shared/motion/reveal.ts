import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input, numberAttribute, signal } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    '[class.reveal-pending]': 'state() === "pending"',
    '[class.reveal-in]': 'state() === "entering"',
    '[style.--reveal-delay]': 'appReveal() + "ms"',
    '(focusin)': 'showImmediately()',
    '(animationend)': 'finish($event)',
    '(animationcancel)': 'finish($event)',
  },
})
export class Reveal {
  readonly appReveal = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });
  protected readonly state = signal<'visible' | 'pending' | 'entering'>('visible');

  constructor() {
    const { nativeElement } = inject(ElementRef<HTMLElement>);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined'
        || matchMedia('(prefers-reduced-motion: reduce)').matches
        || nativeElement.matches(':focus-within')) return;

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (this.state() === 'pending') this.state.set('entering');
      }, { rootMargin: '0px 0px -28px 0px' });
      this.state.set('pending');
      observer.observe(nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected showImmediately(): void {
    this.state.set('visible');
  }

  protected finish(event: AnimationEvent): void {
    if (event.target === event.currentTarget && event.animationName === 'portfolio-reveal') {
      this.showImmediately();
    }
  }
}
