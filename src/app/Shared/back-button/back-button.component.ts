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

  constructor(
    private router: Router,
  ) {
  }

  directToPage(route?: string): void {
    if (route != null && route !== 'https://swp.apps.lab.notary.ir/' && route !== 'https://web.kateb.ir/') {
      this.router.navigate([route]);
    } else if (route === 'https://swp.apps.lab.notary.ir/' || route === 'https://web.kateb.ir/') {
      window.location.href = route;
    } else {
      this.router.navigate(['/'])
    }
  }
}
