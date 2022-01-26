/*
 * @Author: your name
 * @Date: 2021-10-14 14:18:03
 * @LastEditTime: 2022-01-26 11:36:57
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\utils\auth.js
 */
import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzk3LjAuNDY5Mi43MSBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MjAwMjg2LCJ0ZW5hbnRJZCI6NzIsIm5hbWUiOiLpmYjoj4EiLCJhY2NvdW50IjoiYmlkLUtkdVdwWWtGcXhPR0RsbHcyMTg5MjIiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLUtkdVdwWWtGcXhPR0RsbHcyMTg5MjIiLCJuaWNrTmFtZSI6IumZiOiPgSIsIm1vYmlsZSI6IjE4MDM4NjYxMDE0IiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwidXNlcklkIjoyMDAyODYsInRlbmFudElkIjo3MiwiZW1wbG95ZWVJZCI6NjQ5Nywib3duZXJJZCI6MTA0LCJyZXNpZGVudElkIjowLCJyZW50ZXJJZCI6MH0sInRlbmFudElkIjo3MiwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjQzMjA5MzY5LCJhY2NvdW50IjoiYmlkLUtkdVdwWWtGcXhPR0RsbHcyMTg5MjIifQ.5gGkG7trezIpWqlBtglN7-AFCvRf_DiG8uGwtATvPgO1yQSFbpZi2KaxULkKzUbyiUDoUI2tbZp_g53_4Aix2Q';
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
