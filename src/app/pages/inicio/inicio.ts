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
  protected readonly search = signal('');
  protected readonly technology = signal<(typeof TECHNOLOGIES)[number]>(TECHNOLOGIES[0]);
  protected readonly copyStatus = signal('');
  protected readonly motionPaused = signal(false);
  protected readonly whatsappUrl = `https://wa.me/${PROFILE.phoneNumber.slice(1)}`;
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
      ].join(' '));
      return terms.every((term) => content.includes(term));
    });
  });

  protected showProjects(category: ProjectCategory | 'Todos'): void {
    this.category.set(category);
    this.search.set('');
  }

  protected toggleMotion(): void {
    this.motionPaused.update((paused) => !paused);
  }

  protected async copyEmail(): Promise<void> {
    this.copyStatus.set('');
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.copyStatus.set('Correo copiado.');
    } catch {
      this.copyStatus.set('No se pudo copiar. Puedes seleccionar la dirección o usar el enlace de correo.');
    }
  }

  private normalize(value: string): string {
    return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es');
  }
}
