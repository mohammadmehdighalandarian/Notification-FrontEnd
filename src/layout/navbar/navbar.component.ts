import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../environment/environment';

@Component({
  standalone: true,
  selector: 'jhi-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export default class NavbarComponent implements OnInit {




  headerUrl = '';
  authHeaderUrl = '';
  constructor(private http: HttpClient, private snackBar: MatSnackBar) {

      this.headerUrl = environment.Header.headerUrl;
      this.authHeaderUrl = environment.Header.authHeaderUrl;

  }


  @Output() navbarLoadedStatus = new EventEmitter<boolean>();  // Event emitter to send load status
  isNavbarLoaded = false;

  ngOnInit(): void {
    const currentHost = window.location.host;
    const currentDomain = window.location.hostname;
    const currentOrigin = window.location.origin;

   
   this.http.get(this.authHeaderUrl + '/CommonHeader/Get', {
      withCredentials: true,
      headers: {
        'SWP_USER_TOKEN': this.getCookie('SWP_USER_TOKEN'),
        'Host': currentHost,
        'Domain': currentDomain,
        'Origin': currentOrigin
      },
      responseType: 'text'
    }).subscribe(
      (value) => {
        let navContainer = document.getElementById("myNav");
        if (navContainer != null) {
          navContainer.innerHTML = value;
        }
        this.isNavbarLoaded = true;
        this.navbarLoadedStatus.emit(this.isNavbarLoaded); // Emit true on success
        console.log();
      },
      error => {
        this.isNavbarLoaded = false;
        this.navbarLoadedStatus.emit(this.isNavbarLoaded); // Emit false on error
      }
    );
  }

  
  private getCookie(name: string) {
    let ca: Array<string> = document.cookie.split(';');
    let caLen: number = ca.length;
    let cookieName = `${name}=`;
    let c: string;

    for (let i: number = 0; i < caLen; i += 1) {
      c = ca[i].replace(/^\s+/g, '');
      if (c.indexOf(cookieName) == 0) {
        return c.substring(cookieName.length, c.length);
      }
    }
    return '';
  }

}
