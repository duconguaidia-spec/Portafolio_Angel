import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-project-cover',
  imports: [Icon],
  template: `
    @if (cover() === 'agrocampo') {
      <div class="cover agro" aria-hidden="true">
        <div class="agro-preview">
          <div class="preview-bar"><span></span><strong>AgroCampo</strong></div>
          <div class="preview-grid">
            <img class="preview-map" src="images/agrocampo.webp" alt="" loading="lazy">
            <div class="preview-stats">
              <span>Sector agropecuario</span>
              <div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </div>
          </div>
          <div class="preview-line"></div>
        </div>
      </div>
    } @else {
      <div class="cover iot" aria-hidden="true">
        <div class="iot-flow">
          <div class="iot-node"><app-icon name="layers" /><span>Sensores</span></div>
          <div class="iot-line"></div>
          <div class="iot-node iot-board"><app-icon name="chip" /><span>ESP32</span></div>
          <div class="iot-line"></div>
          <div class="iot-node"><app-icon name="globe" /><span>MQTT</span></div>
        </div>
      </div>
    }
  `,
  styleUrl: './project-cover.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly cover = input.required<'agrocampo' | 'finca'>();
}
