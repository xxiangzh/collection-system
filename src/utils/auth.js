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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk4LjAuNDc1OC4xMDIgU2FmYXJpLzUzNy4zNiIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjIwMDM5NywidGVuYW50SWQiOjgzLCJuYW1lIjoi5p2O6I65Lea1i-ivlSIsImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCIsInN0YXRlIjowLCJuaWNrTmFtZSI6IuadjuiOuSIsIm1vYmlsZSI6IjE3NjEyNDc2NjkwIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjIwMDM5NywidGVuYW50SWQiOjgzLCJlbXBsb3llZUlkIjo2NTcwLCJvd25lcklkIjowLCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjo4MywiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjQ2MjM3MTMyLCJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQifQ.QvrWAaDvQ9I3TsVsSEGzaG40n-5VuxUqQ_4qtfs7dpt9NgvD1adFA-c3S46KkBRY2nd_2VOCSZl4ks7HACT7BQ';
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
