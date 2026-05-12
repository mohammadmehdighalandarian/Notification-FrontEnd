export interface INewMessageModel {
  messageId: string;
  externalTrackCode: string;
  originalSystem: number;
  serviceType: number;
  eventType: number;
  receiverId: string;
  messageTitle: string;
  messageSenderSystem: number;
  miniApp: number;
  messageCategory: number;
  messageSeveriry: number;
  messageFullText: string;
  messageShortText: string;
  messageCreateDate: number; // You can use Date if you plan to convert this string to a Date object
  messageExpireDate: number; // Same as above
  actionsName: number;
  actionLink: string;
  actionExpireDate: number; // Same as above
  persianOriginalSystemName:string;
}
