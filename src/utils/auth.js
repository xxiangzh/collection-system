/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2021-12-24 14:28:19
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk2LjAuNDY2NC4xMTAgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjIwMDI4NiwidGVuYW50SWQiOjcyLCJuYW1lIjoi6ZmI6I-BIiwiYWNjb3VudCI6ImJpZC1LZHVXcFlrRnF4T0dEbGx3MjE4OTIyIiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1LZHVXcFlrRnF4T0dEbGx3MjE4OTIyIiwibmlja05hbWUiOiLpmYjoj4EiLCJtb2JpbGUiOiIxODAzODY2MTAxNCIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsInVzZXJJZCI6MjAwMjg2LCJ0ZW5hbnRJZCI6NzIsImVtcGxveWVlSWQiOjY0OTcsIm93bmVySWQiOjAsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjowfSwidGVuYW50SWQiOjcyLCJjbGllbnQiOiJXRUIiLCJleHAiOjE2NDAzNDM5NzQsImFjY291bnQiOiJiaWQtS2R1V3BZa0ZxeE9HRGxsdzIxODkyMiJ9.wXMrffkuvhv-jnSouIXhZ8lTG-89bmATEC_yN8LIEgLwqEn8iDFNBE6VQ-CwAlS1qVRonsVEtrUXT82nGFUtpA';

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
