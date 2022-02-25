/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-01-24 09:51:32
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk4LjAuNDc1OC4xMDIgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjYwLCJ0ZW5hbnRJZCI6MSwibmFtZSI6Iuabuei2hSIsImFjY291bnQiOiJiaWQtS1FDakhDU1lZZmh1c2F3VzE4OTY3OCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtS1FDakhDU1lZZmh1c2F3VzE4OTY3OCIsIm5pY2tOYW1lIjoi5pu56LaFIiwibW9iaWxlIjoiMTg5MTE1OTQyNTciLCJlbWFpbCI6IiIsIndlY2hhdCI6bnVsbCwiZGluZ2RpbmciOiIiLCJ1c2VySWQiOjYwLCJ0ZW5hbnRJZCI6MSwiZW1wbG95ZWVJZCI6NjUwMSwib3duZXJJZCI6MjU2NzEsInJlc2lkZW50SWQiOjAsInJlbnRlcklkIjo5MTA3fSwidGVuYW50SWQiOjEsImNsaWVudCI6IldFQiIsImV4cCI6MTY0NTc4Mzg2MSwiYWNjb3VudCI6ImJpZC1LUUNqSENTWVlmaHVzYXdXMTg5Njc4In0.H_TJozA2nC_SiTJhQaoBTgb9jTt1GeWhONZfXK939qCusZKU3fS9Ayd1-cOqxnt0WfO-0lWX7Jad_AGrz65t1Q';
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
