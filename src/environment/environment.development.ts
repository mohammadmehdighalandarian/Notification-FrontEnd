export const environment = {
  production: false,

  BaseUrl: "https://localhost:7262/api/Message",

  ApiUrl: {
    AllNewMessage: "https://localhost:7262/api/Message/NewMessages",
    AllHistoryMessage: "https://localhost:7262/api/Message/MessageHistory",
    MessageCount: "https://localhost:7262/api/Message/MessagesCount",
    ReadMessageStatus: "https://localhost:7262/api/Message/ReadMessageStatus",
    GetMessageByExternalTrackCode: "https://localhost:7262/api/Message/MessageByExternalTrackCode",
  },

  Header: {
    RedirectToLoginPage: "https://swp.apps.lab.notary.ir/user/login",
    headerUrl: "https://swp.apps.lab.notary.ir",
    authHeaderUrl: "/auth-proxy",
  },
};
