import { ChangeDetectionStrategy, Component } from '@angular/core';

const STREAMS = ['010110100101101001', '101001010010110100', '001011010011010110', '110010100100101101'];

@Component({
  selector: 'app-lluvia-binaria',
  host: { 'aria-hidden': 'true' },
  templateUrl: './lluvia-binaria.html',
  styleUrl: './lluvia-binaria.css',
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
