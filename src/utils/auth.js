/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-04-21 16:55:13
 * @LastEditors: caihuijie
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS84Ni4wLjQyNDAuMTk4IFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoyMDA0ODUsInRlbmFudElkIjoxLCJuYW1lIjoi5YiY5bCP5Y2OIiwiYWNjb3VudCI6ImJpZC1Qa0FMUmttVnhydmpqcXV3MjY4NDg2IiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1Qa0FMUmttVnhydmpqcXV3MjY4NDg2Iiwic3RhdGUiOjAsIm5pY2tOYW1lIjoiVHJ1ZSIsIm1vYmlsZSI6IjE4MzcwMDk4NTM0IiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjIwMDQ4NSwidGVuYW50SWQiOjEsImVtcGxveWVlSWQiOjY2NTYsIm93bmVySWQiOjIxODYzLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MzE1fSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY1ODMxMTEzNiwiYWNjb3VudCI6ImJpZC1Qa0FMUmttVnhydmpqcXV3MjY4NDg2In0.NbJKqbRAxapUnaVseWApwFwc3RVuotFpyQ0phaJqJsRBKhJYbF658Bd_cfa-DDjh_xpzwmhkMrqrQvcP6ZpbPQ';
export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue, {
    domain: ['localhost', '127.0.0.1', '192.168.18.108', '192.168.18.106', '120.79.150.108'].includes(document.domain)
      ? document.domain
      : '.itianding.com',
  });
}

export function removeToken() {
  Cookies.remove(TokenKey, {
    domain: ['localhost', '127.0.0.1', '192.168.18.108', '192.168.18.106', '120.79.150.108'].includes(document.domain)
      ? document.domain
      : '.itianding.com',
  });
}

export function setFineToken(token) {
  return Cookies.set('fine_auth_token', token, {
    domain: ['localhost', '127.0.0.1', '192.168.18.108'].includes(document.domain) ? document.domain : '.itianding.com',
  });
}

export function getSystemId() {
  return localStorage.getItem('system_id');
}

export function setSystemId(id) {
  localStorage.setItem('system_id', id || defaultSettings.systemId);
}
