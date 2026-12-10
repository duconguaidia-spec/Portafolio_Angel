import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, Project } from '../../data/projects.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/motion/reveal';
import { ProjectCover } from '../../shared/project-cover/project-cover';
import { FlujoAgrocampo } from './flujo-agrocampo/flujo-agrocampo';

@Component({
  selector: 'app-proyecto-detalle',
  imports: [RouterLink, Icon, ProjectCover, FlujoAgrocampo, Reveal],
  templateUrl: './proyecto-detalle.html',
  styleUrl: './proyecto-detalle.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProyectoDetalle {
  readonly project = input.required<Project>();

  protected readonly nextProject = computed(() => {
    const position = PROJECTS.indexOf(this.project());
    return PROJECTS[(position + 1) % PROJECTS.length];
  });
}
