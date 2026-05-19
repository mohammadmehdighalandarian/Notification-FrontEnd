import { Component, Input } from '@angular/core';
import { MatIconModule} from "@angular/material/icon";
import {Router} from "@angular/router";

@Component({
  selector: 'app-back-button',
  standalone: true,
  imports: [
   MatIconModule
  ],
  templateUrl: './back-button.component.html',
})
export class BackButtonComponent {
  @Input() redirectURL?: string;
  private readonly appDomains = ['https://swp.apps.lab.notary.ir', 'https://web.kateb.ir'];
  constructor(
    private router: Router,
  ) {
  }

  directToPage(route?: string): void {
    if (!route) {
      this.router.navigate(['/']);
      return;
    }

    const normalizedRoute = route.replace(/\/$/, '');

    if (this.appDomains.includes(normalizedRoute)) {
      window.location.href = normalizedRoute;
      return;
    }

    const isAbsoluteUrl = /^https?:\/\//i.test(route);

    if (isAbsoluteUrl) {
      const targetUrl = new URL(route);
      const isAppDomain = this.appDomains.includes(targetUrl.origin);

      if (isAppDomain) {
        const currentOrigin = window.location.origin;
        const fallbackOrigin = targetUrl.origin;
        const destinationOrigin = this.appDomains.includes(currentOrigin)
          ? currentOrigin
          : fallbackOrigin;

        window.location.href = `${destinationOrigin}${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
        return;
      }

      window.location.href = route;
      return;
    }

    this.router.navigate([route]);
  }
}
