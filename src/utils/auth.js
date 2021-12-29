/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2021-12-29 11:12:10
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk2LjAuNDY2NC4xMTAgU2FmYXJpLzUzNy4zNiBFZGcvOTYuMC4xMDU0LjYyIiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwMjg3LCJ0ZW5hbnRJZCI6NzIsIm5hbWUiOiLnjovngo7mnqsiLCJhY2NvdW50IjoiYmlkLUhpbUZCaVNuSXZ0ZUlpY3E2MzY1ODMiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLUhpbUZCaVNuSXZ0ZUlpY3E2MzY1ODMiLCJuaWNrTmFtZSI6IiIsIm1vYmlsZSI6IjE4MDE5MTEyMTQ5IiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwidXNlcklkIjoyMDAyODcsInRlbmFudElkIjo3MiwiZW1wbG95ZWVJZCI6NjUwMSwib3duZXJJZCI6MCwicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6NzIsImNsaWVudCI6IldFQiIsImV4cCI6MTY0MDc2ODg2MywiYWNjb3VudCI6ImJpZC1IaW1GQmlTbkl2dGVJaWNxNjM2NTgzIn0.yXmPbMNnGPxNs5IesB996Tkn217nAz7_I9WJa-uzCYFssQWtRd8_R7dpvVLi8NiyPw-PrNVwgeCbX5JL20WroQ';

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
