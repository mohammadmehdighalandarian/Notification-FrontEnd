(function (window) {
  window.env = window.env || {};

  window.env.config = {
    BaseUrl: "/api/Message",

    ApiUrl: {
      AllNewMessage: "${ALL_NEW_MESSAGE}",
      AllHistoryMessage: "${ALL_HISTORY_MESSAGE}",
      MessageCount: "${MESSAGE_COUNT}",
      ReadMessageStatus: "${READ_MESSAGE_STATUS}",
      GetMessageByExternalTrackCode: "${GET_MESSAGE_BY_EXTERNAL_TRACK_CODE}"
    },

    Header: {
      RedirectToLoginPage: "${REDIRECT_TO_LOGIN_PAGE}",
      headerUrl: "${HEADER_URL}",
      authHeaderUrl: "${AUTH_HEADER_URL}"
    },
  };
})(this);
