import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PORTFOLIO_SECTIONS } from '../../data/profile.data';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  protected readonly links = PORTFOLIO_SECTIONS;

  protected readonly activeOptions = {
    paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'exact',
  } as const;
}
