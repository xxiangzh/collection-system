/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2021-12-17 17:08:14
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85Ni4wLjQ2NjQuMTEwIFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoyMDA0MDAsInRlbmFudElkIjo3MiwibmFtZSI6Iuadjua0quWdpCIsImFjY291bnQiOiJiaWQtRFZrZFhuY1RXaU5mYUdEejc5MzIwMiIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtRFZrZFhuY1RXaU5mYUdEejc5MzIwMiIsIm5pY2tOYW1lIjoi5LiB57KJZHBzOTBiIiwibW9iaWxlIjoiMTUzNjE1MjI4MjciLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJ1c2VySWQiOjIwMDQwMCwidGVuYW50SWQiOjcyLCJlbXBsb3llZUlkIjo2NTA3LCJvd25lcklkIjo5NywicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6NzIsImNsaWVudCI6IldFQiIsImV4cCI6MTYzOTk5NTY3MywiYWNjb3VudCI6ImJpZC1EVmtkWG5jVFdpTmZhR0R6NzkzMjAyIn0.QPBXch3AjxWgNycFLVWdcwmsxIjwB25u_FENqQfrLo6JA8_LvcQowc7UkaKNeCLU3rQMWScxGHaOvAVYzT8YQA';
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
