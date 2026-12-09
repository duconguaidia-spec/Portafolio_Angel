import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EDUCATION, PROFILE, TECHNOLOGIES } from '../../data/profile.data';
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory } from '../../data/projects.data';
import { Icon } from '../../shared/icon/icon';
import { ProjectCard } from '../../shared/project-card/project-card';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Icon, ProjectCard],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inicio {
  protected readonly profile = PROFILE;
  protected readonly education = EDUCATION;
  protected readonly technologies = TECHNOLOGIES;
  protected readonly filters = ['Todos', ...PROJECT_CATEGORIES] as const;
  protected readonly category = signal<ProjectCategory | 'Todos'>('Todos');
  protected readonly projects = computed(() => {
    const category = this.category();
    return category === 'Todos' ? PROJECTS : PROJECTS.filter((project) => project.category === category);
  });
}
