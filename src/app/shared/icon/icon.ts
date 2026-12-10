import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'code' | 'database' | 'chip' | 'tools' | 'pin' | 'mail' | 'layers' | 'globe' |
  'terminal' | 'search' | 'copy' | 'phone' | 'message' | 'close' | 'arrow-up' | 'arrow-right' | 'external-link';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
}
