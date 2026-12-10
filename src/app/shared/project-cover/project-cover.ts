import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-project-cover',
  templateUrl: './project-cover.html',
  styleUrl: './project-cover.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly cover = input.required<'agrocampo' | 'finca'>();
}
