import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-project-cover',
  template: `
    @if (cover() === 'agrocampo') {
      <img class="cover" src="images/agrocampo-inicio.jpg" width="1355" height="623" loading="lazy"
        alt="Captura del inicio de AgroCampo con el menú y la presentación de la plataforma agropecuaria">
    } @else {
      <img class="cover" src="images/prototipo-esp32.webp" width="1355" height="621" loading="lazy"
        alt="Recreación de la maqueta MicroCultivos con dos camas de cultivo, tuberías de riego, depósito de agua y una placa ESP32 con sensores">
    }
  `,
  styleUrl: './project-cover.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly cover = input.required<'agrocampo' | 'finca'>();
}
