import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, ProjectCategory } from '../../data/projects.data';
import { Icon, IconName } from '../icon/icon';
import { ProjectCover } from '../project-cover/project-cover';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, Icon, ProjectCover],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();

  protected readonly tags = computed(() => {
    const project = this.project();
    return project.stack.slice(0, project.cover ? 4 : 3);
  });

  protected readonly icons: Record<ProjectCategory, IconName> = {
    'Full-stack': 'layers', IoT: 'chip', Backend: 'database', Frontend: 'code',
  };
}
