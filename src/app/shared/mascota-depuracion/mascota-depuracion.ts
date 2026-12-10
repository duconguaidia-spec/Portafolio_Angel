import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mascota-depuracion',
  host: { 'aria-hidden': 'true' },
  templateUrl: './mascota-depuracion.html',
  styleUrl: './mascota-depuracion.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MascotaDepuracion {}
