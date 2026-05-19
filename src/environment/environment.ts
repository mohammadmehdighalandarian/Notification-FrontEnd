// // export const environment = {
// //   production: true,
// //   MessageCount: 'https://notification-be-notification.apps.prod.kateb.ir/api/Message/MessagesCount',
// //   AllNewMessage: 'https://notification-be-notification.apps.prod.kateb.ir/api/Message/NewMessages',
// //   AllHistoryMessage: 'https://notification-be-notification.apps.prod.kateb.ir/api/Message/MessageHistory',
// //   ReadMessageStatus: 'https://notification-be-notification.apps.prod.kateb.ir/api/Message/ReadMessageStatus',
// //   GetMessageByExternalTrackCode:"https://notification-be-notification.apps.prod.kateb.ir/api/Message/MessageByExternalTrackCode",
// //   RedirectToLoginPage: 'https://web.kateb.ir/use/login',
// //   headerUrlKateb: 'https://web.kateb.ir',
// //   authHeaderUrlKateb: 'https://auth-swp.apps.prod.kateb.ir',
// //   headerUrlNotary: 'https://swp.apps.lab.notary.ir',
// //   authHeaderUrlNotary: 'https://auth-api-ch-super-web.apps.lab.notary.ir',
// //   KeyOfGetTokenFromCookie: 'SWP_USER_TOKEN',
// //   KeyForSetTokenInHeader: 'Authorization',
// //   TypeOfAuthentication: 'Bearer',
// //   ParamNameForPageCount: 'pageCount',
// //   ParamNameForPageNumber: 'PageNo',
// //   ParamNameForReadMessage: 'externalTrackCode'
// // };



// export const environment = {
//   production: true,
//   AllNewMessage: 'https://localhost:7262/api/Message/NewMessages',
//   AllHistoryMessage: 'https://localhost:7262/api/Message/MessageHistory',
//   MessageCount: 'https://localhost:7262/api/Message/MessagesCount',
//   ReadMessageStatus: 'https://localhost:7262/api/Message/ReadMessageStatus',
//   GetMessageByExternalTrackCode:"https://localhost:7262/api/Message/MessageByExternalTrackCode",
//   RedirectToLoginPage: 'https://swp.apps.lab.notary.ir/user/login',
//   headerUrlKateb: 'https://web.kateb.ir',
//   authHeaderUrlKateb: 'https://auth-swp.apps.prod.kateb.ir',
//   headerUrlNotary: 'https://swp.apps.lab.notary.ir',
//   authHeaderUrlNotary: 'https://auth-api-ch-super-web.apps.lab.notary.ir',
//   KeyOfGetTokenFromCookie: 'SWP_USER_TOKEN',
//   KeyForSetTokenInHeader: 'Authorization',
//   TypeOfAuthentication: 'Bearer',
//   ParamNameForPageCount: 'pageCount',
//   ParamNameForPageNumber: 'PageNo',
//   ParamNameForReadMessage: 'externalTrackCode'
// };


const config = (window as { [key: string]: any })["env"]?.config;

export const environment = {
  production: false,

  BaseUrl: config?.BaseUrl || "https://localhost:7262/api/Message",

  ApiUrl: {
    AllNewMessage: (config?.BaseUrl || "https://localhost:7262/api/Message") + (config?.ApiUrl?.AllNewMessage || "/NewMessages"),
    AllHistoryMessage: (config?.BaseUrl || "https://localhost:7262/api/Message") + (config?.ApiUrl?.AllHistoryMessage || "/MessageHistory"),
    MessageCount: (config?.BaseUrl || "https://localhost:7262/api/Message") + (config?.ApiUrl?.MessageCount || "/MessagesCount"),
    ReadMessageStatus: (config?.BaseUrl || "https://localhost:7262/api/Message") + (config?.ApiUrl?.ReadMessageStatus || "/ReadMessageStatus"),
    GetMessageByExternalTrackCode: (config?.BaseUrl || "https://localhost:7262/api/Message") + (config?.ApiUrl?.GetMessageByExternalTrackCode || "/MessageByExternalTrackCode"),
  },

  Header: {
    RedirectToLoginPage: config?.Header?.RedirectToLoginPage || "https://swp.apps.lab.notary.ir/user/login",
    headerUrl: config?.Header?.headerUrl || "https://swp.apps.lab.notary.ir",
    authHeaderUrl: config?.Header?.authHeaderUrl || "https://auth-api-ch-super-web.apps.lab.notary.ir",
  },
};

