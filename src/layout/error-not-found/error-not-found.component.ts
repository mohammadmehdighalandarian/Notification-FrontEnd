import { Component, OnInit } from '@angular/core';
import { environment } from '../../environment/environment';

@Component({
  selector: 'app-error-not-found',
  standalone: true,
  templateUrl: './error-not-found.component.html',
  styleUrl: './error-not-found.component.css'
})
export class ErrorNotFoundComponent implements OnInit {

  redirectUrl = '';

  constructor() {}

  ngOnInit(): void {
    this.redirectUrl = environment.Header.RedirectToLoginPage;

    window.location.href = this.redirectUrl;
  }
}
