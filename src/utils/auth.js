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
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEwMC4wLjQ4OTYuMTI3IFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoyLCJ1c2VyQ2FjaGVQT0pPIjp7ImlkIjoyMDAzOTcsInRlbmFudElkIjo4MywibmFtZSI6IuadjuiOuS3mtYvor5UiLCJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLXloaVl5a2xxYkJ6a1FNdmgxODEzMjQiLCJzdGF0ZSI6MCwibmlja05hbWUiOiJNaWEiLCJtb2JpbGUiOiIxNzYxMjQ3NjY5MCIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiIiwidXNlcklkIjoyMDAzOTcsInRlbmFudElkIjo4MywiZW1wbG95ZWVJZCI6NjU3MCwib3duZXJJZCI6MCwicmVzaWRlbnRJZCI6MCwicmVudGVySWQiOjB9LCJ0ZW5hbnRJZCI6ODMsImNsaWVudCI6IldFQiIsImV4cCI6MTY1NDc2OTE0NiwiYWNjb3VudCI6ImJpZC15aGlZeWtscWJCemtRTXZoMTgxMzI0In0.NqcBdWuLzcZyysC9cWS5WMrgsfv7BPfWa1pCjU-2Fxpeb34M-01-iA2SNy8wNAFVmdJTDy6UC68BTpy5uICmKg';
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
