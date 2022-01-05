/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2021-12-31 16:44:00
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85Ni4wLjQ2NjQuMTEwIFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjo2MzAxOSwidGVuYW50SWQiOjEsIm5hbWUiOiLpmYjkv4rkuJwiLCJhY2NvdW50IjoiYmlkLWRCZ1duRnJ1VFpyYURlTlkwNzM1NjkiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLWRCZ1duRnJ1VFpyYURlTlkwNzM1NjkiLCJuaWNrTmFtZSI6IjQyNjc1NiIsIm1vYmlsZSI6IjE4NTI5NTExMDMzIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwidXNlcklkIjo2MzAxOSwidGVuYW50SWQiOjEsImVtcGxveWVlSWQiOjY0OTYsIm93bmVySWQiOjIyMDMyLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjoxLCJjbGllbnQiOiJXRUIiLCJleHAiOjE2NDEzNzU2OTgsImFjY291bnQiOiJiaWQtZEJnV25GcnVUWnJhRGVOWTA3MzU2OSJ9.-PSN7ad355iNh-tU-WKWY-Eizq0-NVt9JZ2B4xwkY0uDSXxc-A-Iy5VS3JJEftT4-jLOe3gFOpiTQW7mIeXPpg';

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
