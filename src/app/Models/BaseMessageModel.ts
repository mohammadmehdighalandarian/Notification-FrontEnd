export interface IBaseMessageModel<T> {
  httpStatusCode: number;
  reasonCode: number;
  responseDescription: string;
  responseDateTime: string;
  totalCount: number;
  data: T[];
}
