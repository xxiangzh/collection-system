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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMC4wLjQ4OTYuMTI3IFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoyMDA1MDAsInRlbmFudElkIjoxLCJuYW1lIjoi6Zu35b636ZKmIiwiYWNjb3VudCI6ImJpZC1lZ1hya1RMUUhjVlJRZHhHMzkzNjI4IiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1lZ1hya1RMUUhjVlJRZHhHMzkzNjI4Iiwic3RhdGUiOjAsIm5pY2tOYW1lIjoi6Zu35b636ZKmIiwibW9iaWxlIjoiMTc2ODc2NDc5NjMiLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJhcHBsZVVzZXJJZCI6IiIsInVzZXJJZCI6MjAwNTAwLCJ0ZW5hbnRJZCI6MSwiZW1wbG95ZWVJZCI6NjY5Miwib3duZXJJZCI6Nzk4MTEsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjo0ODl9LCJ0ZW5hbnRJZCI6MSwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjUyODY3NzEyLCJhY2NvdW50IjoiYmlkLWVnWHJrVExRSGNWUlFkeEczOTM2MjgifQ.56UnXDr4YSQQFRHrtGahPrXfHc3vP4sW8vKHYwX-Kud7P_MQXlnl88Wh02xwtyQ_bis0sxgXb3as0kwK7_-KBA';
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
