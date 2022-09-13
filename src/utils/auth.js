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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwNS4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwNjQ3LCJ0ZW5hbnRJZCI6MSwibmFtZSI6IuWwuemqp-mjniIsImFjY291bnQiOiJiaWQtVWdSS2xGbXprTVF3VUxLWjY2MjM5NCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtVWdSS2xGbXprTVF3VUxLWjY2MjM5NCIsInN0YXRlIjowLCJuaWNrTmFtZSI6IuWwuemqp-mjniIsIm1vYmlsZSI6IjE4NjgwMzMyOTczIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjIwMDY0NywidGVuYW50SWQiOjEsImVtcGxveWVlSWQiOjY3OTMsIm93bmVySWQiOjAsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjowfSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY2MzA2MDA1MCwiYWNjb3VudCI6ImJpZC1VZ1JLbEZtemtNUXdVTEtaNjYyMzk0In0.y_ZD-KO8xHyBykHb_3f2v24JJkSzOgIClrX1oSf5RI4EKfPayWAZbTA7COHgMyT3u43I_5hBZXTQ5BxYRk26Uw';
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
