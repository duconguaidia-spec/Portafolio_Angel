import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input, numberAttribute, signal } from '@angular/core';
import { MotionPreference } from './motion-preference';

@Directive({
  selector: '[appReveal]',
  host: {
    '[class.reveal-in]': 'revealing()',
    '[style.--reveal-delay]': 'appReveal() + "ms"',
    '(animationend)': 'finish($event)',
    '(animationcancel)': 'finish($event)',
  },
})
export class Reveal {
  readonly appReveal = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });
  protected readonly revealing = signal(false);

  constructor() {
    const { nativeElement } = inject(ElementRef<HTMLElement>);
    const destroyRef = inject(DestroyRef);
    const motion = inject(MotionPreference);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!motion.paused()) this.revealing.set(true);
      }, { threshold: 0.08 });
      observer.observe(nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected finish(event: AnimationEvent): void {
    if (event.target === event.currentTarget && event.animationName === 'portfolio-reveal') {
      this.revealing.set(false);
    }
  }
}
