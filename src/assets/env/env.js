(function (window) {
  window.env = window.env || {};

  window.env.config = {
    BaseUrl: "https://localhost:7262/api/Message",

    ApiUrl: {
      AllNewMessage: "/NewMessages",
      AllHistoryMessage: "/MessageHistory",
      MessageCount: "/MessagesCount",
      ReadMessageStatus: "/ReadMessageStatus",
      GetMessageByExternalTrackCode: "/MessageByExternalTrackCode"
    },

    Header: {
      RedirectToLoginPage: "https://swp.apps.lab.notary.ir/user/login",
      headerUrl: "https://swp.apps.lab.notary.ir",
      authHeaderUrl: "https://auth-api-ch-super-web.apps.lab.notary.ir"
    },
  };
})(this);
