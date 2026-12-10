import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mascota-depuracion',
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="mascota-sprite">
      <img class="mascota-gestos" src="images/mascota-depuracion.webp" width="512" height="128" alt="" decoding="async">
      <img class="mascota-pensando" src="images/mascota-pensando.png" width="128" height="128" alt="" decoding="async">
    </div>
    <span class="mascota-senal mascota-advertencia"></span>
    <span class="mascota-senal mascota-idea"></span>
  `,
  styleUrl: './mascota-depuracion.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MascotaDepuracion {}
