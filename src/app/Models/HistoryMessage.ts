export interface IMessageHistory {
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
  messageCreateDate: number;
  messageExpireDate: number;
  actionsName: number;
  actionLink: string;
  actionExpireDate: number;
  seenTimeStamp: number;
  seenChannel: number;
  sourceEventData: string;
  seenChannelText: number;
  persianOriginalSystemName: string;
}

