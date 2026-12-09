import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  protected readonly links = [
    { anchor: 'proyectos', label: 'Proyectos' },
    { anchor: 'tecnologias', label: 'Tecnologías' },
    { anchor: 'trayectoria', label: 'Trayectoria' },
  ];

  protected readonly activeOptions = {
    paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'exact',
  } as const;
}
