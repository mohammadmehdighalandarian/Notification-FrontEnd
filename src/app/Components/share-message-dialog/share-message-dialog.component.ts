import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {NgClass, NgForOf, NgIf, NgStyle} from "@angular/common";
import {MatIconModule} from '@angular/material/icon';
import {MatGridListModule} from '@angular/material/grid-list';

@Component({
  selector: 'app-share-message-dialog',
  standalone: true,
  imports: [NgForOf, MatDialogModule, MatIconModule, MatGridListModule],
  templateUrl: './share-message-dialog.component.html',
  styleUrl: './share-message-dialog.component.css'
})
export class ShareMessageDialogComponent {
  textForShare: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: {
      message: string,
      messageTitle: string,
      seenChannel: string,
      seenTimeStamp: string,
      messageCreateDate: string,
      messageSenderSystem: string
    },
    private dialogRef: MatDialogRef<ShareMessageDialogComponent>
  ) {
    this.textForShare = this.data.messageTitle + '\n\n' + this.data.message;
  }


  // Method to close the dialog
  closeDialog() {
    this.dialogRef.close();
  }

  shareOptions = [
    {type: 'gmail', label: 'Gmail', name: '/assets/images/gmail.png', color: 'primary'},
    {type: 'facebook', label: 'Facebook', name: '/assets/images/facebook.png', color: 'accent'},
    {type: 'twitter', label: 'Twitter', name: '/assets/images/twitter.png', color: 'warn'},
    {type: 'whatsapp', label: 'WhatsApp', name: '/assets/images/whatsapp.png', color: 'primary'},
    // {type: 'rubika', label: 'Rubika', name: '/assets/images/Rubika.png', color: 'primary'},
    {type: 'telegram', label: 'Telegram', name: '/assets/images/telegram.png', color: 'primary'}
    // Add more options as needed
  ];

  shareVia(app: string) {
    const encodedMessage = encodeURIComponent(this.textForShare);

    let url = '';
    switch (app) {
      case 'gmail':
        url = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&body=${encodedMessage}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedMessage}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodedMessage}`;
        break;
      case 'whatsapp':
        url = `https://web.whatsapp.com/send?text=${encodedMessage}`;
        break;
      case 'bale':
         url = `bale://share?text=${encodedMessage}`
        break;
      case 'telegram':

        url = `https://t.me/share/url?url=${encodedMessage}`; // Telegram share URL
        break;
      default:
        return;
    }
    window.open(url, '_blank');
    this.closeDialog();
  }


}
