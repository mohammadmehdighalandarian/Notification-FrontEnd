export interface INewMessageCountModel{
  data: Data;
  reasonCode: number;
  httpStatusCode:number;
  responseDescription: string | null;
}
export interface Data{
  historyMessageCount: number;
  newMessageCount: number;
}
