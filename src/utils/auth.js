/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-01-08 09:44:58
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85Ny4wLjQ2OTIuNzEgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjIwMDQwMCwidGVuYW50SWQiOjcyLCJuYW1lIjoi5p2O5rSq5Z2kIiwiYWNjb3VudCI6ImJpZC1EVmtkWG5jVFdpTmZhR0R6NzkzMjAyIiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1EVmtkWG5jVFdpTmZhR0R6NzkzMjAyIiwibmlja05hbWUiOiLkuIHnsolkcHM5MGIiLCJtb2JpbGUiOiIxNTM2MTUyMjgyNyIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsInVzZXJJZCI6MjAwNDAwLCJ0ZW5hbnRJZCI6NzIsImVtcGxveWVlSWQiOjY1MDcsIm93bmVySWQiOjk3LCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjo3MiwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjQyODQyOTYxLCJhY2NvdW50IjoiYmlkLURWa2RYbmNUV2lOZmFHRHo3OTMyMDIifQ.5ZhpSX3kkN58ntzHFvMPiGkxeRRFJADJ6cGBAvHmA7rw3IFDfBiYbPHKqz1FdTUv0XX0EgNU2Q1XASSZOf2taw';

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
