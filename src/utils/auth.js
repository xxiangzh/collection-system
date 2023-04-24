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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwOS4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwOTc0LCJ0ZW5hbnRJZCI6MjM4LCJuYW1lIjoi5p2O6I65IiwiYWNjb3VudCI6ImJpZC15aGlZeWtscWJCemtRTXZoMTgxMzI0IiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC15aGlZeWtscWJCemtRTXZoMTgxMzI0Iiwic3RhdGUiOjAsIm5pY2tOYW1lIjoiTWlhIiwibW9iaWxlIjoiMTc2MTI0NzY2OTAiLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJhcHBsZVVzZXJJZCI6IiIsInVzZXJJZCI6MjAwOTc0LCJ0ZW5hbnRJZCI6MjM4LCJlbXBsb3llZUlkIjo3MTE3LCJvd25lcklkIjpudWxsLCJyZXNpZGVudElkIjpudWxsLCJyZW50ZXJJZCI6bnVsbH0sInRlbmFudElkIjoyMzgsImNsaWVudCI6IldFQiIsImV4cCI6MTY4MTI5Nzk5NSwiYWNjb3VudCI6ImJpZC15aGlZeWtscWJCemtRTXZoMTgxMzI0In0.2NBq_4uuk9alKlwpkWR2wSLPpjeamVwBhleIeFw75ZS22joPrXPR7a0m-dvPwX-Qmrs4F0iLunvuPtWiXvof_w';
export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue, {
    domain: ['localhost', '192.168.4.76', '192.168.18.108', '192.168.18.106', '120.79.150.108'].includes(document.domain)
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
