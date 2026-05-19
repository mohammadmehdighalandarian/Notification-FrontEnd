import {Component, OnInit} from '@angular/core';
import {Dir} from "@angular/cdk/bidi";
import {MatIcon} from "@angular/material/icon";
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from "@angular/material/card";
import {MessageService} from "../../Services/Notification";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {IMessageHistory} from "../../Models/HistoryMessage";
import {INewMessageModel} from "../../Models/NewMessageModel";
import {Subscription} from "rxjs";
import {MatIconButton} from "@angular/material/button";
import {MatMenuItem} from "@angular/material/menu";
import {DeleteDialogComponent} from "../delete-dialog/delete-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import moment from "jalali-moment";
import {NgClass, NgForOf, NgIf, NgStyle} from "@angular/common";
import {ShareMessageDialogComponent} from '../share-message-dialog/share-message-dialog.component';

@Component({
  selector: 'app-show-single-message',
  standalone: true,
  imports: [
    Dir,
    MatIcon,
    MatCard,
    MatCardSubtitle,
    MatCardTitle,
    MatCardHeader,
    MatCardContent,
    MatIconButton,
    RouterLink,
    MatMenuItem,
    NgIf,
    NgForOf
  ],
  templateUrl: './show-single-message.component.html',
  styleUrl: './show-single-message.component.scss'
})
export class ShowSingleMessageComponent implements OnInit {
  messageId: string | null = null;
  newMessages: INewMessageModel[] = [];
  historyMessages: IMessageHistory[] = [];
  wantedMessage: any = {};
  subscriptions: Subscription = new Subscription(); // To manage subscriptions
  shamsiDate: string = '';
  selectedMessage: any;
  isHistory = -1;
  isLoading = true; // Loading state


  constructor(
    public dialog: MatDialog,
    private route: ActivatedRoute,
    private ReadMessageService: MessageService,
    private router: Router
  ) {}

  public ngOnInit() {

    const ExternalTrackCode = this.route.snapshot.paramMap.get('externalTrackCode');
    this.isHistory = history.state.selectedTabIndex ?? 0; // 0 mean false(newMessage)  1 mean True (historyMessage)

    this.ReadMessageService.getMessageByExternalTrackCode(ExternalTrackCode).subscribe({
      next: (Message) => {
        if (Message.data===null || Message.reasonCode != 0) {
          this.BackToPreState();
        }

        this.selectedMessage = Message.data;
        if (this.isHistory===0 && !this.selectedMessage.seenChannel && !this.selectedMessage.seenChannel) {

          this.ReadMessageService.ReadMessage(this.selectedMessage.externalTrackCode).subscribe();
        }
        this.isLoading = false; // Stop loading when data is fetched
      },
      error: (response) => {
        console.log(response);
        this.BackToPreState();
      },
    });

  }


  // public isHistoryMessage(message: any): message is IMessageHistory {
  //   return (message as IMessageHistory).seenChannel !== undefined;
  // }

  
  public ConvertToShamsiDate(date: number): string {
    const unixTimestamp = date * 1000;
    this.shamsiDate = moment(unixTimestamp).locale('fa').format('HH:mm jYYYY/jMM/jDD'); // Time first, then date
    return this.shamsiDate;
  }
  downloadTxtFile() {
    const content = `
    Title: ${this.wantedMessage.messageTitle}
    Date: ${this.wantedMessage.messageCreateDate}
    Content: ${this.wantedMessage.messageFullText}
  `;

    // Create a blob object representing the file's data as a UTF-8 string
    const blob = new Blob([content], {type: 'text/plain'});

    // Create an anchor element and simulate a click to download the file
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `${this.wantedMessage.messageTitle || 'message'}.txt`;  // File name
    link.click();  // Trigger the download
  }
  shareMessage() {
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(this.wantedMessage.url)}&text=${encodeURIComponent(this.wantedMessage.messageFullText)}`;
    // Open the Telegram share link
    window.open(telegramUrl, '_blank');
  }
  openDeleteDialog(): void {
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
  openShareDialog(event: MouseEvent) {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();

    // Define the object to pass to the dialog
    const dialogData = {
      message: this.selectedMessage.messageFullText,
      messageTitle: this.selectedMessage.messageTitle,
      seenChannel: this.selectedMessage.seenChannel,
      seenTimeStamp: this.selectedMessage.seenTimeStamp,
      messageCreateDate: this.selectedMessage.messageCreateDate,
      messageSenderSystem: this.selectedMessage.messageSenderSystem
    };

    // Open dialog and pass the object using `data`
    const dialogRef = this.dialog.open(ShareMessageDialogComponent, {
      position: {top: `${rect.bottom + window.scrollY}px`, left: `${rect.left + window.scrollX}px`},
      hasBackdrop: false,
      data: dialogData // Pass data here
    });
  }
  BackToPreState(){
    this.router.navigate(['/'], {state: {selectedTabIndex: this.isHistory}});
  }

}
