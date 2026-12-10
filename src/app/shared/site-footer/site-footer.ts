import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/profile.data';
import { Reveal } from '../motion/reveal';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Reveal],
  template: `
    <footer>
      <div class="shell footer-inner" appReveal>
        <span>Ángel Ducon <span class="footer-divider">/</span> {{ location }}</span>
        <a routerLink="/" fragment="inicio">Volver al inicio</a>
      </div>
    </footer>
  `,
  styles: `
    footer { border-top: 1px solid var(--line); background: var(--paper); color: var(--muted); }
    .footer-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .6rem 1.5rem; padding-block: 1.6rem; font-size: .88rem; }
    .footer-divider { margin-inline: .32rem; color: var(--accent); }
    a { color: var(--accent); text-underline-offset: .2em; transition: transform .22s; }
    a:hover { transform: translateY(var(--hover-lift)); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly location = PROFILE.location;
}
