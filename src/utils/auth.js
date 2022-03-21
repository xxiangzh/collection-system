/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-03-04 16:21:20
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk5LjAuNDg0NC43NCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwMjgzLCJ0ZW5hbnRJZCI6NzIsIm5hbWUiOiLmnY7ojrkiLCJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJzdGF0ZSI6MCwibmlja05hbWUiOiLmnY7ojrkiLCJtb2JpbGUiOiIxNzYxMjQ3NjY5MCIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiIiwidXNlcklkIjoyMDAyODMsInRlbmFudElkIjo3MiwiZW1wbG95ZWVJZCI6NjQ5OCwib3duZXJJZCI6OTksInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjowfSwidGVuYW50SWQiOjcyLCJjbGllbnQiOiJXRUIiLCJleHAiOjE2NDc4NjIzOTcsImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCJ9.kZlIEWIf4_A_xStHkLC-boBC_xXmjPEbNN_UY7E1xxIQo4TkaEh6HYJjnY_bBp1fh1c8H7xTl9nf7QfnDFhKug';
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

export function getSystemId() {
  return localStorage.getItem('system_id');
}

export function setSystemId(id) {
  localStorage.setItem('system_id', id || defaultSettings.systemId);
}
