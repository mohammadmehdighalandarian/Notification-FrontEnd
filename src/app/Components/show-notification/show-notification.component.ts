import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import {MatTabChangeEvent, MatTabsModule} from '@angular/material/tabs';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatChipsModule} from '@angular/material/chips';
import {MatMenuModule} from '@angular/material/menu';
import {MatDialog} from '@angular/material/dialog';
import {DeleteDialogComponent} from "../delete-dialog/delete-dialog.component";
import {MessageService} from "../../Services/Notification";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {INewMessageModel} from "../../Models/NewMessageModel";
import {NgClass, NgForOf, NgIf, NgStyle} from "@angular/common";
import {IMessageHistory} from "../../Models/HistoryMessage";
import {MatIconModule} from "@angular/material/icon";
import {MatFormField, MatPrefix} from "@angular/material/form-field";
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatInput, MatInputModule} from "@angular/material/input";
import {BackButtonComponent} from "../../Shared/back-button/back-button.component";
import {ShowDetailService} from "../../Services/showdetali";
import {window} from 'rxjs/operators';
import moment from "jalali-moment";
import {MatPaginator, MatPaginatorIntl} from "@angular/material/paginator";
import {getFarsiPaginatorIntl} from "../../Services/Pagination";
import {MatSelectChange} from '@angular/material/select';

import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {ShareMessageDialogComponent} from '../share-message-dialog/share-message-dialog.component';



@Component({
  selector: 'app-show-notification',
  standalone: true,
  imports: [MatFormFieldModule,FormsModule, MatInputModule, MatSelectModule, MatTabsModule, MatCardModule, MatIconModule, MatButtonModule,
    MatMenuModule, MatChipsModule, MatProgressBarModule, NgForOf,
    MatFormField, NgIf, ReactiveFormsModule, MatInput, BackButtonComponent, RouterLink, NgClass, NgStyle, MatPrefix,
    MatPaginator],
  providers: [
    {provide: MatPaginatorIntl, useValue: getFarsiPaginatorIntl()}
  ],
  templateUrl: './show-notification.component.html',
  styleUrl: './show-notification.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ShowNotificationComponent implements OnInit {

  isLoading = false;
  Loading = false;
  orderFlag = false;
  searchControl = new FormControl('', {validators: [Validators.pattern('^[\\w\\d\\s\u0600-\u06FF\uFB8A\u067E\u0686\u06AF\u200C\u200F\u0621-\u064A\u0660-\u0669]+$')]});
  isValidSearch=true;
  newMessageCount = 0;
  historyMessageCount = 0;
  historyMessages: IMessageHistory[] = [];
  newMessages: INewMessageModel[] = [];
  filteredHistoryMessages: IMessageHistory[] = [];
  filteredMessages: INewMessageModel[] = [];
  isExpired: boolean = false;
  shamsiDate: string = '';
  pageSizeNewMessage: number = 10;
  pageSizeHistory: number = 10;

  pageIndexNewMessage: number = 0;
  pageNewMessageNumbers: number[] = [];

  pageIndexHitory: number = 0;
  pageHistoryNumbers: number[] = [];

  isServicesCalled: boolean = true;


  constructor(public dialog: MatDialog, private Service: MessageService, private showDetailService: ShowDetailService,
              private router: Router, private route: ActivatedRoute) {
    this.searchControl.valueChanges.subscribe(value => {
      if (value !== null) {
        this.applyFilter(value);
      } else {
        this.applyFilter('');
      }
    });
  }

  allowOnlyLetters(event: KeyboardEvent): void {
    const regex = /^[a-zA-Z\u0600-\u06FF0-9]+$/; // Persian, English letters, and numbers
    const inputChar = event.key;

    
    if (!regex.test(inputChar)) {
      event.preventDefault();
      this.isValidSearch = false;
    } else {
      this.isValidSearch = true;
    }

  }
  applyFilter(filter: string | Event) {
    let filterValue: string;
    let filterValue_fa: string;
    if (filter == null) {
      this.filteredMessages = this.newMessages;
      this.filteredHistoryMessages = this.historyMessages;
    } else {
      if (filter instanceof Event) {
        const inputElement = filter.target as HTMLInputElement;
        filterValue = inputElement.value.toLowerCase();
      } else {
        filterValue = filter.toLowerCase();
      }

      filterValue_fa = filterValue.replace(/ی/g, 'ي').replace(/ک/g, 'ك');

      if (this.selectedTabIndex === 0) {
        // Filter messages
        this.filteredMessages = this.newMessages.filter(message =>
          (message.messageTitle.toLowerCase().includes(filterValue) || message.messageTitle.toLowerCase().includes(filterValue_fa)) ||
          (message.messageFullText.toLowerCase().includes(filterValue) || message.messageFullText.toLowerCase().includes(filterValue_fa)) ||
          (message.persianOriginalSystemName.toLowerCase().includes(filterValue) || message.persianOriginalSystemName.toLowerCase().includes(filterValue_fa))
        );

      } else {
        //filter HistoryMessage
        this.filteredHistoryMessages = this.historyMessages.filter(message =>
          (message.messageTitle.toLowerCase().includes(filterValue) || message.messageTitle.toLowerCase().includes(filterValue_fa)) ||
          (message.messageFullText.toLowerCase().includes(filterValue) || message.messageFullText.toLowerCase().includes(filterValue_fa)) ||
          (message.persianOriginalSystemName.toLowerCase().includes(filterValue) || message.persianOriginalSystemName.toLowerCase().includes(filterValue_fa))
        );

      }

    }


  }
  clearSearch() {
    const searchInput = document.querySelector('.group .input') as HTMLInputElement;
    if (searchInput) {
      searchInput.value = '';
    }
  }
  ngOnInit() {
    this.Loading = true;
    this.isServicesCalled = true;
    this.route.queryParams.subscribe(params => {
      this.selectedTabIndex = history.state.selectedTabIndex;
    });

    this.Service.getMessagesCount().subscribe({
      next: (Message) => {
        this.newMessageCount = Message.data.newMessageCount;
        this.historyMessageCount = Message.data.historyMessageCount;
        if (Message.reasonCode != 0 || Message.httpStatusCode!=200) {
          this.isServicesCalled = false;
        }
        this.getNewMessages();
        this.getHistoryMessages();
        this.calculatePageNumbersOfHistory();
        this.calculatePageNumberOfNewMessage();

      },
      error: (response) => {
        console.log(response);
        this.Loading = false;
        this.isServicesCalled = false;
      },
    });
    this.filteredMessages = [...this.newMessages];
  }
  ShareMessage: any = {};
  shareMessage(wantedMessage: INewMessageModel) {
    this.ShareMessage = wantedMessage;

    // Define the object to pass to the dialog
    const dialogData = {
      message: this.ShareMessage.messageFullText,
      messageTitle: this.ShareMessage.messageTitle,
      seenChannel: this.ShareMessage.seenChannel,
      seenTimeStamp: this.ShareMessage.seenTimeStamp,
      messageCreateDate: this.ShareMessage.messageCreateDate,
      messageSenderSystem: this.ShareMessage.messageSenderSystem
    };

    // Open dialog and pass the object using `data`
    const dialogRef = this.dialog.open(ShareMessageDialogComponent, {
      hasBackdrop: true, // Ensure there is a backdrop
      backdropClass: 'transparent-backdrop', // Optional: Add a custom transparent backdrop class
      data: dialogData
    });

    // Handle dialog close if needed
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog was closed', result);
    });
  }
  openShareDialog(event: MouseEvent) {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();


  }
  public getNewMessages(): void {
    const pageNoNewMessage = this.pageIndexNewMessage + 1; // Page index starts from 0, so add 1
    this.Service.getAllNewMessage(this.pageSizeNewMessage, pageNoNewMessage).subscribe({
      next: (Message) => {
        if (Message.reasonCode != 0 || Message.httpStatusCode!=200) {
          this.isServicesCalled = false;
        }
        this.Loading = false;
        this.newMessages = Message.data;
        this.filteredMessages = Message.data;
        this.filteredMessages = Message.data.sort((a: INewMessageModel, b: INewMessageModel) => {
          return new Date(b.messageCreateDate).getTime() - new Date(a.messageCreateDate).getTime();
        });

      },
      error: (response) => {
        console.log(response);
        this.isServicesCalled = false;
      },
    });
  }
  public getHistoryMessages(): void {
    const pageNo = this.pageIndexHitory + 1;
    this.Service.getMessageHistory(this.pageSizeHistory, pageNo).subscribe({
      next: (Message) => {

        if (Message.reasonCode != 0 || Message.httpStatusCode!=200) {
          this.isServicesCalled = false;
        }
        this.historyMessages = Message.data;
        this.filteredHistoryMessages = Message.data;
        this.filteredHistoryMessages = Message.data.sort((a: IMessageHistory, b: IMessageHistory) => {
          return new Date(b.messageCreateDate).getTime() - new Date(a.messageCreateDate).getTime();
        });
        //this.updateLoadingState();
      },
      error: (response) => {
        console.log(response);
        this.isServicesCalled = false;
      },
    });
  }
  calculatePageNumbersOfHistory() {
    const totalPages = Math.ceil(this.historyMessageCount / this.pageSizeHistory);
    this.pageHistoryNumbers = Array.from({length: totalPages}, (_, i) => i);
  }
  calculatePageNumberOfNewMessage(){
    const totalPages = Math.ceil(this.newMessageCount / this.pageSizeNewMessage);
    this.pageNewMessageNumbers = Array.from({length: totalPages}, (_, i) => i);
  }
  onPageSelect(event: MatSelectChange): void {
    this.pageIndexHitory = event.value;
    this.getHistoryMessages();
  }
  onPageSelectNewMessage(event: MatSelectChange):void{
    this.pageIndexNewMessage=event.value;
    this.getNewMessages();
  }
  updateLoadingState() {
    if (this.newMessages.length && this.historyMessages.length) {
      this.Loading = false; // All data loaded, stop loading
      this.filteredMessages = [...this.newMessages]; // Update filtered messages if needed
    }
  }
  onPageChangeHistoryMessage(event: any): void {
    this.pageIndexHitory = event.pageIndex;
    this.pageSizeHistory = event.pageSize;
    this.getHistoryMessages();
  }
  onPageChangeNewMessage(event: any): void {
    this.pageIndexNewMessage = event.pageIndex;
    this.getNewMessages();
  }
  public IsExpiered(date: number): boolean {

    const unixTimestamp = date * 1000;
    const MessageExpierDate = moment(unixTimestamp).locale('fa').format('jYYYY/jMM/jDD HH:mm');


    const todayShamsiDate = moment().locale('fa').format('jYYYY/jMM/jDD HH:mm');


    if (date && todayShamsiDate > MessageExpierDate) {
      return true;
    }
    return false;
  }
  public onSelectMessage(message: any) {
    //this.showDetailService.selectMessage(message);
    this.router.navigate(['/ShowMessage',message.externalTrackCode], {state: {selectedTabIndex: this.selectedTabIndex}});
  }
  ConvertToShamsiDate(date: number): string {
    const unixTimestamp = date * 1000;
    this.shamsiDate = moment(unixTimestamp).locale('fa').format('jYYYY/jMM/jDD HH:mm');

    const todayShamsiDate = moment().locale('fa').format('jYYYY/jMM/jDD');

    if (this.shamsiDate.startsWith(todayShamsiDate)) {
      this.shamsiDate = 'امروز ';
    }

    return this.shamsiDate;
  }
  onMenuClick(event: Event) {
    event.stopPropagation();  // Stops the click event from propagating to the parent (a tag)
    event.preventDefault();   // Prevents the default anchor tag behavior (navigation)
  }
  orderBtn_Clicked(): void {
    this.isValidSearch=true;
    this.orderFlag = !this.orderFlag;
    this.filteredMessages = this.filteredMessages.reverse();
    this.filteredHistoryMessages = this.filteredHistoryMessages.reverse();
  }
  openDeleteDialog(messageId: string): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      // ... any additional options for the dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // Handle the delete action here (e.g., remove the message)
        console.log('Delete confirmed');
      } else {
        console.log('Delete canceled');
      }
    });
  }
  getMessageBorderColor(severity: number): string {
    switch (severity) {
      case 1:
        return '#4949f6'; // Blue
      case 2:
        return 'orange'; // Orange
      case 3:
        return '#ea4545'; // Red
      default:
        return '#f2f2f2'; // Default or fallback color
    }
  }
  getAdviceText(severity: number): string {
    switch (severity) {
      case 1:
        return "پیام های اطلاعاتی";
      case 2:
        return "پیام با درجه اهمیت کم";
      case 3:
        return "پیام با درجه اهمیت بالا";
      default:
        return "سایر";
    }
  }
  public getMessageBackColor(expireDateString: number): string {
    const expireDate = new Date(expireDateString); // Convert string to Date
    if (expireDateString && expireDate.getTime() < Date.now()) {
      return '#b9b6b6'; // Expired color
    } else {
      return '#f2f2f2'; // Active color
    }
  }
  protected readonly window = window;
  protected readonly document = document;
  public goToPeshkhan() {
    globalThis.window.location.href = document.location.host.includes('web.kateb.ir') ? 'https://web.kateb.ir/' : 'https://swp.apps.lab.notary.ir/'
  }
  public shortTheMessageForShow(text: string) {
    if (text.length > 100) {
      return text.substring(0, 100) + '....';
    }
    return text;
  }
  public navigateToExternalUrl() {
    globalThis.window.location.href = 'https://swp.apps.lab.notary.ir/home/index';
  }
  selectedTabIndex = 0; // Default to the "New Messages" tab
  onTabChange(event: MatTabChangeEvent): void {
    this.selectedTabIndex = event.index;
    // Clear the search input when switching tabs
    this.searchControl.setValue('');
    // Apply the filter based on the new tab
    this.applyFilter('');
  }

}
