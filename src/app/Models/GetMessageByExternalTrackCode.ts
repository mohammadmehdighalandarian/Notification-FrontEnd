import { IMessageHistory } from "./HistoryMessage";

export interface IGetMessageByExternalTrackCode{
  responseDescription: string;
  ApiGw_Code:string;
  httpStatus:string;
  reasonCode: number;
  httpStatusCode:number;
  data: IMessageHistory;
}
