import { ChangeDetectionStrategy, Component } from '@angular/core';

const STREAMS = ['010110100101101001', '101001010010110100', '001011010011010110', '110010100100101101'];

@Component({
  selector: 'app-lluvia-binaria',
  host: { 'aria-hidden': 'true' },
  template: `
    @for (stream of streams; track stream.left) {
      <span [style.left.%]="stream.left" [style.animation-duration.s]="stream.speed" [style.animation-delay.s]="stream.delay">{{ stream.bits }}</span>
    }
  `,
  styles: `
    :host { pointer-events: none; position: fixed; z-index: -1; inset: 0; overflow: hidden; }
    span {
      position: absolute;
      top: 0;
      color: #73ddd9;
      mask-image: linear-gradient(transparent, #000a 65%, #000);
      font: 600 .78rem/1.2 var(--mono);
      letter-spacing: .18rem;
      writing-mode: vertical-rl;
      text-orientation: upright;
      animation: binary-fall linear infinite;
    }
    @keyframes binary-fall {
      from { transform: translateY(-105%); }
      to { transform: translateY(100dvh); }
    }
    @media (max-width: 650px) { span:nth-child(even) { display: none; } }
    @media (prefers-reduced-motion: reduce) { :host { display: none; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LluviaBinaria {
  protected readonly streams = Array.from({ length: 17 }, (_, index) => ({
    left: 2 + index * 6,
    speed: 13 + (index % 5) * 2,
    delay: -((index * 7 + 2) % 19),
    bits: STREAMS[index % STREAMS.length],
  }));
}
