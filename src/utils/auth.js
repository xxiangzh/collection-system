/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-01-05 16:58:36
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk2LjAuNDY2NC45MyBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6NjMwMTksInRlbmFudElkIjoxLCJuYW1lIjoi6ZmI5L-K5LicIiwiYWNjb3VudCI6ImJpZC1kQmdXbkZydVRacmFEZU5ZMDczNTY5IiwiZ2VuZGVyIjpudWxsLCJpc0VuYWJsZWQiOjEsImlzVmlzaWJsZSI6bnVsbH0sIm9ubHlMb2dpbiI6IiIsImFjY291bnRPYmoiOnsiYWNjb3VudCI6ImJpZC1kQmdXbkZydVRacmFEZU5ZMDczNTY5Iiwibmlja05hbWUiOiI0MjY3NTYiLCJtb2JpbGUiOiIxODUyOTUxMTAzMyIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsInVzZXJJZCI6NjMwMTksInRlbmFudElkIjoxLCJlbXBsb3llZUlkIjo2NDk2LCJvd25lcklkIjoyMjAzMiwicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6MSwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjQxMzkyMTk3LCJhY2NvdW50IjoiYmlkLWRCZ1duRnJ1VFpyYURlTlkwNzM1NjkifQ.x-RrbTCrNFXQK8l9AgzZYGGYM-wcN43Gw4UmvCjUf1TrhyUYB-Wi88kWW8NKqF-up9fKiV_3p5jo7uWDIFpxvQ';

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
