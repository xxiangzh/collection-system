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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwNi4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwMzE0LCJ0ZW5hbnRJZCI6MSwibmFtZSI6IuiUoei-ieadsCIsImFjY291bnQiOiJiaWQtWk9QclVpY2Z6WGVvV2tUUjM3NjU5MCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtWk9QclVpY2Z6WGVvV2tUUjM3NjU5MCIsInN0YXRlIjowLCJuaWNrTmFtZSI6Ismq0L7QvcmUIiwibW9iaWxlIjoiMTM2MzE3ODI5NjQiLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJhcHBsZVVzZXJJZCI6IiIsInVzZXJJZCI6MjAwMzE0LCJ0ZW5hbnRJZCI6MSwiZW1wbG95ZWVJZCI6NjUyMywib3duZXJJZCI6bnVsbCwicmVzaWRlbnRJZCI6bnVsbCwicmVudGVySWQiOm51bGx9LCJ0ZW5hbnRJZCI6MSwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjY2Nzc2MjQ5LCJhY2NvdW50IjoiYmlkLVpPUHJVaWNmelhlb1drVFIzNzY1OTAifQ.wxlQAhUYUS-T2eAeT62febC0YIySRPBzKUonq4TgyoLcBIJ_YPJvt4QAobkbkplDRQGbN0LTAeNC5r8RrzGGgg';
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
