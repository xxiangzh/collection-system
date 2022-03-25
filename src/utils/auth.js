/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-03-04 16:21:20
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85OC4wLjQ3NTguMTAyIFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoyMDAyODMsInRlbmFudElkIjo3MiwibmFtZSI6IuadjuiOuSIsImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQteWhpWXlrbHFiQnprUU12aDE4MTMyNCIsInN0YXRlIjowLCJuaWNrTmFtZSI6IuadjuiOuSIsIm1vYmlsZSI6IjE3NjEyNDc2NjkwIiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjIwMDI4MywidGVuYW50SWQiOjcyLCJlbXBsb3llZUlkIjo2NDk4LCJvd25lcklkIjo5OSwicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6NzIsImNsaWVudCI6IldFQiIsImV4cCI6MTY0ODIwNjQ5MSwiYWNjb3VudCI6ImJpZC15aGlZeWtscWJCemtRTXZoMTgxMzI0In0.Mb-6i-Mo6I9EVkKMeH46z8Zdv173Tn269soluhbFOat4fnCS2cCVpqbFijnIlfOSjaS914aAd0Am7aSxZqE02Q';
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

export function getSystemId() {
  return localStorage.getItem('system_id');
}

export function setSystemId(id) {
  localStorage.setItem('system_id', id || defaultSettings.systemId);
}
