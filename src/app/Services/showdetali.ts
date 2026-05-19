import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShowDetailService {

  // Create a BehaviorSubject to hold the selected message data
  private selectedMessageSource = new BehaviorSubject<any>(null);
  selectedMessage = this.selectedMessageSource.asObservable();

  // Method to change the current selected message
selectMessage(message: any) {
    this.selectedMessageSource.next(message);
  }

}
