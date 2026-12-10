import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTFOLIO_SECTIONS, PROFILE, WHATSAPP_URL } from '../../data/profile.data';
import { Icon } from '../icon/icon';
import { Reveal } from '../motion/reveal';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Icon, Reveal],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly profile = PROFILE;
  protected readonly links = PORTFOLIO_SECTIONS;
  protected readonly whatsappUrl = WHATSAPP_URL;
  protected readonly copyStatus = signal('');

  protected async copyEmail(): Promise<void> {
    this.copyStatus.set('');
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copyStatus.set('Correo copiado.');
    } catch {
      this.copyStatus.set('No se pudo copiar. Puedes seleccionar la dirección o usar el enlace de correo.');
    }
  }
}
