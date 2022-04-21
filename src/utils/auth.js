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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMC4wLjQ4OTYuODggU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjE1MTYzNDUwNTU0NjE0NDE1NDEsInRlbmFudElkIjoxLCJuYW1lIjoi6JSh6L6J5p2wIiwiYWNjb3VudCI6ImJpZC1MRnBlcUpmZ1ZNSktMV3dUMDA5NzAyIiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1MRnBlcUpmZ1ZNSktMV3dUMDA5NzAyIiwic3RhdGUiOjAsIm5pY2tOYW1lIjoi5LiB57KJbjU0bHBqIiwibW9iaWxlIjoiMTM2MzE3ODI5NjQiLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJhcHBsZVVzZXJJZCI6IiIsInVzZXJJZCI6MTUxNjM0NTA1NTQ2MTQ0MTU0MSwidGVuYW50SWQiOjEsImVtcGxveWVlSWQiOjE1MDk0NTUyODY0Mjg5MTM2NjYsIm93bmVySWQiOjAsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjowfSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY1MDU1MTgxOSwiYWNjb3VudCI6ImJpZC1MRnBlcUpmZ1ZNSktMV3dUMDA5NzAyIn0.1DgXpQ0k2YjiyLxGoNyamWdnpmV71OJKXU9AIEFWDuo4Pr_MgQ47Z-Yc4hFFU2F6N9j_NpCGO_odbzWO--izYw';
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
