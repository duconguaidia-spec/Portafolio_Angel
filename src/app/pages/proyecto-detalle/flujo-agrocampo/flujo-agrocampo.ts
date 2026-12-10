import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'app-flujo-agrocampo',
  imports: [Icon],
  templateUrl: './flujo-agrocampo.html',
  styleUrl: './flujo-agrocampo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FlujoAgrocampo {
  protected readonly steps = [
    { title: 'Frontend Angular', detail: 'Solicita los datos del inicio', icon: 'code', status: 'Angular inicia la petición.' },
    { title: 'MID en Go / Beego', detail: 'Coordina las consultas', icon: 'layers', status: 'El MID distribuye la consulta entre los servicios.' },
    { title: 'Servicios REST', detail: 'Entregan los datos de cada módulo', icon: 'database', status: 'Los servicios devuelven los datos al MID.' },
  ] as const;

  protected readonly step = signal(-1);
  protected readonly status = computed(() => {
    const step = this.step();
    if (step < 0) return 'Inicia la simulación para seguir la petición.';
    return this.steps[step]?.status ?? 'El MID devuelve un JSON con los datos consolidados a Angular.';
  });

  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected simulate(): void {
    clearTimeout(this.timer);
    this.step.set(0);
    this.advance();
  }

  private advance(): void {
    this.timer = setTimeout(() => {
      this.step.update((step) => step + 1);
      if (this.step() < this.steps.length) this.advance();
    }, 850);
  }
}
