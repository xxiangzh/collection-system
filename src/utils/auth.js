/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-04-15 09:11:06
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMC4wLjQ4OTYuNzUgU2FmYXJpLzUzNy4zNiBFZGcvMTAwLjAuMTE4NS4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjIwMDM5MywidGVuYW50SWQiOjEsIm5hbWUiOiLnjovngo7mnqsiLCJhY2NvdW50IjoiYmlkLUhpbUZCaVNuSXZ0ZUlpY3E2MzY1ODMiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLUhpbUZCaVNuSXZ0ZUlpY3E2MzY1ODMiLCJzdGF0ZSI6MCwibmlja05hbWUiOiLpl6rpl6rngawiLCJtb2JpbGUiOiIxODAxOTExMjE0OSIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiIiwidXNlcklkIjoyMDAzOTMsInRlbmFudElkIjoxLCJlbXBsb3llZUlkIjowLCJvd25lcklkIjowLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjoxLCJjbGllbnQiOiJXRUIiLCJleHAiOjE2NTAwMTM4NTQsImFjY291bnQiOiJiaWQtSGltRkJpU25JdnRlSWljcTYzNjU4MyJ9.yxrw75DRQkZrhSESK9BTPl1bKhy17ZyIQtE_BpjqYegAGxh_yGOxuOJ2WVA6WELKU389Ezh3O6cASM4AjUCqHA';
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
