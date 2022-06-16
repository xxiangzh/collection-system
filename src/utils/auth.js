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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMi4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwNTAwLCJ0ZW5hbnRJZCI6MSwibmFtZSI6Iumbt-W-t-mSpiIsImFjY291bnQiOiJiaWQtZWdYcmtUTFFIY1ZSUWR4RzM5MzYyOCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtZWdYcmtUTFFIY1ZSUWR4RzM5MzYyOCIsInN0YXRlIjowLCJuaWNrTmFtZSI6Iumbt-W-t-mSpiIsIm1vYmlsZSI6IjE3Njg3NjQ3OTYzIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjIwMDUwMCwidGVuYW50SWQiOjEsImVtcGxveWVlSWQiOjY2OTIsIm93bmVySWQiOjc5ODExLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6NDg5fSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY1NTM3MzYzOSwiYWNjb3VudCI6ImJpZC1lZ1hya1RMUUhjVlJRZHhHMzkzNjI4In0.w08PxBDqt6R_nv3mZlg1HhXZg7xkxJb94N8UHTwpdoDiUlgRuRRS4adxWss7yMOPHVKaQEK0zXix7DaU-Gm6cg';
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
