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

const TokenKey = `@data_access_token_${import.meta.env.VITE_MODE_API_KEY}`;
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85NC4wLjQ2MDYuNzEgU2FmYXJpLzUzNy4zNiBDb3JlLzEuOTQuMjAwLjQwMCBRUUJyb3dzZXIvMTEuOC41MzEwLjQwMCIsInRva2VuIjoiIiwiaGFzU2V0UGFzc3dvcmQiOiIiLCJzZXJpYWxWZXJzaW9uVUlEIjoiIiwic3RhZ2UiOjIsInVzZXJDYWNoZVBPSk8iOnsiaWQiOjMyMjY3MzAwNTk3OTkxNzUsInRlbmFudElkIjoxNDAsIm5hbWUiOiLmnY7ojrkiLCJhY2NvdW50IjoiYmlkLUxISWZVaGtQSXFRZE9CQ3U5MDY1MjQiLCJnZW5kZXIiOm51bGwsImlzRW5hYmxlZCI6MSwiaXNWaXNpYmxlIjpudWxsfSwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6eyJhY2NvdW50IjoiYmlkLUxISWZVaGtQSXFRZE9CQ3U5MDY1MjQiLCJzdGF0ZSI6MCwibmlja05hbWUiOiLmnY7ojrkiLCJtb2JpbGUiOiIxNzYxMjQ3NjY5MiIsImVtYWlsIjoiIiwid2VjaGF0IjpudWxsLCJkaW5nZGluZyI6IiIsImFwcGxlVXNlcklkIjoiIiwidXNlcklkIjozMjI2NzMwMDU5Nzk5MTc1LCJ0ZW5hbnRJZCI6MTQwLCJlbXBsb3llZUlkIjo0MTQwLCJvd25lcklkIjpudWxsLCJyZXNpZGVudElkIjpudWxsLCJyZW50ZXJJZCI6bnVsbH0sInRlbmFudElkIjoxNDAsImNsaWVudCI6IldFQiIsImV4cCI6MTcxMzM3Mjk2MiwiYWNjb3VudCI6ImJpZC1MSElmVWhrUElxUWRPQkN1OTA2NTI0In0.gxxAXuqvthNP-gthc3mWDvTwu-IWTMd84n9tG9I5LiGsO4wYX7lEj2JCkcXR4Buq-cZrQG5fNXWIVdP1UZWIRw';
export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue, {
    domain: ['localhost', '192.168.4.76', '192.168.18.108', '192.168.18.106', '120.79.150.108', '.itianding.com'].includes(
      document.domain
    )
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
