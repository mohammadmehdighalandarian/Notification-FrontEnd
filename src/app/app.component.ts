import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShowNotificationComponent } from './Components/show-notification/show-notification.component';
import { CommonModule } from '@angular/common';
import NavbarComponent from '../layout/navbar/navbar.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ShowNotificationComponent, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],  // Corrected to "styleUrls"
})
export class AppComponent {
  title = 'MiniWebNotification';
  isNavbarLoaded = false;
  isLoading = true; // Start with loading state as true

  onNavbarLoaded(status: boolean) {
    this.isNavbarLoaded = status;
    this.isLoading = false; // Stop loading once navbar status is received
  }

}
