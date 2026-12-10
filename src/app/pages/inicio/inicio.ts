import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EDUCATION, PROFILE, TECHNOLOGIES } from '../../data/profile.data';
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory } from '../../data/projects.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/motion/reveal';
import { ProjectCard } from '../../shared/project-card/project-card';
import { LluviaBinaria } from './lluvia-binaria/lluvia-binaria';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Icon, ProjectCard, Reveal, LluviaBinaria],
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
  protected readonly search = signal('');
  protected readonly technology = signal<(typeof TECHNOLOGIES)[number]>(TECHNOLOGIES[0]);
  protected readonly terminal = {
    filename: 'perfil.ts',
    declaration: 'const',
    prefix: ' enfoque = [',
    values: "'Web', 'APIs', 'IoT'",
    suffix: '];',
    commands: [
      { prefix: 'bootstrapApplication(', highlight: 'App', suffix: ');' },
      { prefix: '', highlight: 'await', suffix: " http.get('/home');" },
      { prefix: 'mqtt.publish(', highlight: "'telemetria'", suffix: ', datos);' },
    ],
  } as const;
  protected readonly focusAreas = [
    { label: 'Desarrollo full-stack', category: 'Full-stack', icon: 'layers' },
    { label: 'APIs y microservicios', category: 'Backend', icon: 'database' },
    { label: 'IoT y electrónica', category: 'IoT', icon: 'chip' },
  ] as const;

  protected readonly projects = computed(() => {
    const category = this.category();
    const terms = this.normalize(this.search()).split(/\s+/).filter(Boolean);

    return PROJECTS.filter((project) => {
      const categories = [project.category, ...(project.relatedCategories ?? [])];
      if (category !== 'Todos' && !categories.includes(category)) return false;

      const content = this.normalize([
        project.title, project.subtitle, project.summary, ...categories, ...project.stack,
        ...project.sections.map((section) => `${section.title} ${section.body}`),
        ...(project.resources?.flatMap((group) => group.links.map((link) => link.title)) ?? []),
        ...(project.components?.flatMap((group) => group.items) ?? []),
      ].join(' '));
      return terms.every((term) => content.includes(term));
    });
  });

  protected readonly projectCountLabel = computed(() => {
    const count = this.projects().length;
    return `${count} ${count === 1 ? 'proyecto' : 'proyectos'}`;
  });

  protected selectCategory(category: ProjectCategory | 'Todos'): void {
    this.category.set(category);
  }

  protected updateSearch(value: string): void {
    this.search.set(value);
  }

  protected clearSearch(input: HTMLInputElement): void {
    this.updateSearch('');
    input.focus();
  }

  protected resetProjectFilters(input: HTMLInputElement): void {
    this.showProjects('Todos');
    input.focus();
  }

  protected selectTechnology(group: (typeof TECHNOLOGIES)[number]): void {
    this.technology.set(group);
  }

  protected showProjects(category: ProjectCategory | 'Todos'): void {
    this.selectCategory(category);
    this.updateSearch('');
  }

  private normalize(value: string): string {
    return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es');
  }
}
