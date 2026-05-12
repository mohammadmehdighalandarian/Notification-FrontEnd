import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { INewMessageModel } from "../Models/NewMessageModel";
import { INewMessageCountModel } from "../Models/NewMessageCount";
import { Observable } from "rxjs";
import { IBaseMessageModel } from "../Models/BaseMessageModel";
import { IMessageHistory } from "../Models/HistoryMessage";
import { IGetMessageByExternalTrackCode } from "../Models/GetMessageByExternalTrackCode";
import { environment } from "../../environment/environment";

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private AllNewMessage!: string;
  private AllHistoryMessage!: string;
  private MessageCount!: string;
  private ReadMessageStatus!: string;
  private GetMessageByExternalTrackCode!: string;

  private KeyForGetTokenFromCookie!: string;
  private KeyForSetTokenInHeader!: string;
  private TypeOfAuthentication!: string;

  private ParamNameForPageCount!: string;
  private ParamNameForPageNumber!: string;
  private ParamNameForReadMessage!: string;

  constructor(
    private http: HttpClient
  ) {

    // API URLs
    this.AllNewMessage = environment.ApiUrl.AllNewMessage;
    this.AllHistoryMessage = environment.ApiUrl.AllHistoryMessage;
    this.MessageCount = environment.ApiUrl.MessageCount;
    this.ReadMessageStatus = environment.ApiUrl.ReadMessageStatus;
    this.GetMessageByExternalTrackCode = environment.ApiUrl.GetMessageByExternalTrackCode;

    // Auth / headers
    this.KeyForGetTokenFromCookie = "SWP_USER_TOKEN";
    this.KeyForSetTokenInHeader = "Authorization";
    this.TypeOfAuthentication = "Bearer";

    // Params
    this.ParamNameForPageCount = "pageCount";
    this.ParamNameForPageNumber = "PageNo";
    this.ParamNameForReadMessage = "externalTrackCode";

  }


  getAllNewMessage(pageCount?: number, PageNo?: number): Observable<IBaseMessageModel<INewMessageModel>> {
    let params = new HttpParams();

    if (pageCount !== undefined) {
      params = params.set(this.ParamNameForPageCount, pageCount.toString());
    }
    if (PageNo !== undefined) {
      params = params.set(this.ParamNameForPageNumber, PageNo.toString());
    }

    const cookieValue = this.getCookie();

    return this.http.get<IBaseMessageModel<INewMessageModel>>(this.AllNewMessage, {
      params: params,
      withCredentials: true,
      headers: this.getHttpHeaders(cookieValue)
    });
  }
  getMessagesCount(): Observable<INewMessageCountModel> {
    const cookieValue = this.getCookie();
    return this.http.get<INewMessageCountModel>(this.MessageCount, {
      withCredentials: true,
      headers: this.getHttpHeaders(cookieValue)
    });
  }
  getMessageHistory(pageCount?: number, PageNo?: number): Observable<IBaseMessageModel<IMessageHistory>> {
    let params = new HttpParams();
    if (pageCount !== undefined) {
      params = params.set(this.ParamNameForPageCount, pageCount);
    }
    if (PageNo !== undefined) {
      params = params.set(this.ParamNameForPageNumber, PageNo);
    }

    const cookieValue = this.getCookie();

    return this.http.get<IBaseMessageModel<IMessageHistory>>(this.AllHistoryMessage, {
      params: params,
      withCredentials: true,
      headers: this.getHttpHeaders(cookieValue)
    });
  }
  ReadMessage(ExternalTrackCode: string | null | undefined) {
    let params = new HttpParams();

    if (ExternalTrackCode !== undefined && ExternalTrackCode !== null) {
      params = params.set(this.ParamNameForReadMessage, ExternalTrackCode);
    }

    const cookieValue = this.getCookie();
    return this.http.get(this.ReadMessageStatus, {
      params: params,
      withCredentials: true,
      headers: this.getHttpHeaders(cookieValue)
    });
  }

  getMessageByExternalTrackCode(ExternalTrackCode: string | null | undefined): Observable<IGetMessageByExternalTrackCode> {
    let params = new HttpParams();

    if (ExternalTrackCode !== undefined && ExternalTrackCode !== null) {
      params = params.set(this.ParamNameForReadMessage, ExternalTrackCode);
    }

    const cookieValue = this.getCookie();
    return this.http.get<IGetMessageByExternalTrackCode>(this.GetMessageByExternalTrackCode, {
      params: params,
      withCredentials: true,
      headers: this.getHttpHeaders(cookieValue)
    });
  }
  private getHttpHeaders(cookieValue: string) {
    return new HttpHeaders({
      [this.KeyForSetTokenInHeader]: `${this.TypeOfAuthentication} ${cookieValue}`
    });
  }
  private getCookie() {
    let name: string = this.KeyForGetTokenFromCookie;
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
