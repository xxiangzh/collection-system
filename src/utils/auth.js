import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85NC4wLjQ2MDYuNjEgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjI1LCJ0ZW5hbnRJZCI6MCwibmFtZSI6IuadjuiOuSIsImFjY291bnQiOiJiaWQtQXVZWWFRc3RYSHZhelFnYjgxNTY1OCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtQXVZWWFRc3RYSHZhelFnYjgxNTY1OCIsIm5pY2tOYW1lIjoi5p2O6I65IiwibW9iaWxlIjoiMTc2MTI0NzY2OTAiLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJ1c2VySWQiOjI1LCJ0ZW5hbnRJZCI6MCwiZW1wbG95ZWVJZCI6MCwib3duZXJJZCI6MCwicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6MCwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjM0MTUwMjc2LCJhY2NvdW50IjoiYmlkLUF1WVlhUXN0WEh2YXpRZ2I4MTU2NTgifQ.PN9HM4PKg3Z8cCghjA9xDE2h0nMKC36AE1QFTfCwIMGGBhceFc5yTBPgXCs6nzM16_NlId80Rkv3A28F-zqikw';

export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue, {
    domain: ['localhost', '127.0.0.1', '192.168.18.108'].includes(document.domain) ? document.domain : '.itianding.com',
  });
}

export function removeToken() {
  Cookies.remove(TokenKey, {
    domain: ['localhost', '127.0.0.1', '192.168.18.108'].includes(document.domain) ? document.domain : '.itianding.com',
  });
}

export function getSystemId() {
  return localStorage.getItem('system_id');
}

export function setSystemId(id) {
  localStorage.setItem('system_id', id || defaultSettings.systemId);
}
