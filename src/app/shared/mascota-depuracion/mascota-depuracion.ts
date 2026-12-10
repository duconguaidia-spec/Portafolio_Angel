import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mascota-depuracion',
  host: { 'aria-hidden': 'true' },
  template: '<img src="images/mascota-depuracion.webp" width="512" height="128" alt="" decoding="async">',
  styleUrl: './mascota-depuracion.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MascotaDepuracion {}
