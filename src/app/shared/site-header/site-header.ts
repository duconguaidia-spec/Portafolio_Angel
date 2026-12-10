import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../icon/icon';
import { MotionPreference } from '../motion/motion-preference';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  protected readonly motion = inject(MotionPreference);

  protected readonly links = [
    { anchor: 'proyectos', label: 'Proyectos' },
    { anchor: 'tecnologias', label: 'Tecnologías' },
    { anchor: 'trayectoria', label: 'Trayectoria' },
  ];

  protected readonly activeOptions = {
    paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'exact',
  } as const;
}
