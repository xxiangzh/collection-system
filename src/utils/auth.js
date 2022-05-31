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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMC4wLjQ4OTYuMTI3IFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoxMzUyNTQzNDExNDIxMTg3LCJ0ZW5hbnRJZCI6MSwibmFtZSI6IuadjuiOuSIsImFjY291bnQiOiJiaWQtZFhOcWx1YUtOeXJseVlUYjQ2MTU4NyIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtZFhOcWx1YUtOeXJseVlUYjQ2MTU4NyIsInN0YXRlIjowLCJuaWNrTmFtZSI6Ik9QRU4iLCJtb2JpbGUiOiIxNzYxMjQ3NjY5MCIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiIiwidXNlcklkIjoxMzUyNTQzNDExNDIxMTg3LCJ0ZW5hbnRJZCI6MSwiZW1wbG95ZWVJZCI6MTM1MjUzNzkyNjkwMTc2MCwib3duZXJJZCI6MjQxNTQsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjo4Mzc3fSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY1NDAxNjk3OCwiYWNjb3VudCI6ImJpZC1kWE5xbHVhS055cmx5WVRiNDYxNTg3In0.EyJpdQjfFMdv1gEyBv4ziSxyuk2VwUCjGDjGw-CPN682a-e4z-_zIBqrzfw2rfYgm_O8WFOnotRnt2l23rSh1w';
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
