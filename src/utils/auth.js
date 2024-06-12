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

const TokenKey = `@data_access_token_${import.meta.env.VITE_MODE_API_KEY}`;
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzExMi4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MzIyNjczMDA1OTc5NzY2NywidGVuYW50SWQiOjEsIm5hbWUiOiLpmYjkv4rkuJwiLCJhY2NvdW50IjoiYmlkLWF1eFlnaXpwZHZLRnhpd3c3MDU5NjIiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLWF1eFlnaXpwZHZLRnhpd3c3MDU5NjIiLCJzdGF0ZSI6MCwibmlja05hbWUiOiLpmYjkv4rkuJwiLCJtb2JpbGUiOiIxODUyOTUxMTAzMyIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiMDAxNTUyLmZjMjIxYTdkN2M3MzRlZDlhNjhjMzMzNjc4ZjE5Y2IwLjAxNTUiLCJ1c2VySWQiOjMyMjY3MzAwNTk3OTc2NjcsInRlbmFudElkIjoxLCJlbXBsb3llZUlkIjo4NjUsIm93bmVySWQiOm51bGwsInJlc2lkZW50SWQiOm51bGwsInJlbnRlcklkIjpudWxsfSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY4MzUzOTIzNSwiYWNjb3VudCI6ImJpZC1hdXhZZ2l6cGR2S0Z4aXd3NzA1OTYyIn0.em7cGYTkeYonIC79s_-BVQ34bmbFIuBZBTMCwuino6t6OgJVRgNS5vAlZibNyRFZTWcmNdaD-JmfMxgXFwoHsw';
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
  return sessionStorage.getItem('system_id') || defaultSettings.systemId;
}

export function setSystemId(id) {
  sessionStorage.setItem('system_id', id || defaultSettings.systemId);
}
