import {RouterModule, Routes} from '@angular/router';
import NavbarComponent from "../layout/navbar/navbar.component";
import {ShowNotificationComponent} from "../app/Components/show-notification/show-notification.component";
import {NgModule} from "@angular/core";
import { ErrorNotFoundComponent } from '../layout/error-not-found/error-not-found.component';
import { ShowSingleMessageComponent } from '../app/Components/show-single-message/show-single-message.component';

export const routes: Routes = [
  {
    path: '',
    component: NavbarComponent,
    outlet: 'navbar',
  },
  {
    path: '',
    component: ShowNotificationComponent,
  },
  {
    path: 'ShowMessage/:externalTrackCode',
    component: ShowSingleMessageComponent,
  },
  {
    path:'',
    component: ErrorNotFoundComponent,
    outlet: 'Error'
  }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
