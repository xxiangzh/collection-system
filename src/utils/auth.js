/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2021-11-11 09:13:48
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85NS4wLjQ2MzguNjkgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjIwMDQwMiwidGVuYW50SWQiOjAsIm5hbWUiOiLmnY7ojrkiLCJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJuaWNrTmFtZSI6IuadjuiOuSIsIm1vYmlsZSI6IjE3NjEyNDc2NjkwIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwidXNlcklkIjoyMDA0MDIsInRlbmFudElkIjowLCJlbXBsb3llZUlkIjowLCJvd25lcklkIjowLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjowLCJjbGllbnQiOiJXRUIiLCJleHAiOjE2MzcwNTYxNTcsImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCJ9.AIYWwJpYSpsAgOVDD5YFPXzH-mB3T_rv4QHjQCOKlevA0qNqv4ZBuUzIWT5iUKT79gZ-XMD6PR8kAgJEKCeH7w';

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
