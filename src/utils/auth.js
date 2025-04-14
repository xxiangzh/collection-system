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
const OwnerTokenKey = `@data_access_owner_token_${import.meta.env.VITE_MODE_API_KEY}`;
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEzNS4wLjAuMCBTYWZhcmkvNTM3LjM2IiwidG9rZW4iOiIiLCJoYXNTZXRQYXNzd29yZCI6IiIsInNlcmlhbFZlcnNpb25VSUQiOiIiLCJzdGFnZSI6MiwidXNlckNhY2hlUE9KTyI6eyJpZCI6MzIyNjczMDA1OTc5OTAwNSwidGVuYW50SWQiOjE0MCwibmFtZSI6IumHkea1qSIsImFjY291bnQiOiJiaWQtVGJuSWZuUWpqVWh6YWZVTTMyNDgwMyIsImdlbmRlciI6bnVsbCwiaXNFbmFibGVkIjoxLCJpc1Zpc2libGUiOm51bGx9LCJvbmx5TG9naW4iOiIiLCJhY2NvdW50T2JqIjp7ImFjY291bnQiOiJiaWQtVGJuSWZuUWpqVWh6YWZVTTMyNDgwMyIsInN0YXRlIjowLCJuaWNrTmFtZSI6IuawuOi_nCIsIm1vYmlsZSI6IjEzNTgwMTM4NDM5IiwiZW1haWwiOiIiLCJ3ZWNoYXQiOm51bGwsImRpbmdkaW5nIjoiIiwiYXBwbGVVc2VySWQiOiIiLCJ1c2VySWQiOjMyMjY3MzAwNTk3OTkwMDUsInRlbmFudElkIjoxNDAsImVtcGxveWVlSWQiOjIyNDQsIm93bmVySWQiOm51bGwsInJlc2lkZW50SWQiOm51bGwsInJlbnRlcklkIjpudWxsfSwidGVuYW50SWQiOjE0MCwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNzQ0NjM1Njk3LCJhY2NvdW50IjoiYmlkLVRibklmblFqalVoemFmVU0zMjQ4MDMifQ.lQk03ldzO-EjzALZ6KeOgITUgbev14zygKPD50Z-XYjQvDa83RCG0NSJupBVfyJwduox2KJ5sGkM2X8SDB-68w';

function useTokenKey() {
  return window.location.hash?.startsWith('#/ebank/index') ? OwnerTokenKey : TokenKey;
}

export function getToken() {
  return Cookies.get(useTokenKey());
}

export function setToken(token) {
  return Cookies.set(useTokenKey(), token || TokenValue, {
    domain: ['localhost', '192.168.4.76', '192.168.18.108', '192.168.18.106', '120.79.150.108', '.itianding.com'].includes(
      document.domain
    )
      ? document.domain
      : '.itianding.com',
  });
}

export function removeToken() {
  Cookies.remove(useTokenKey(), {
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
  return sessionStorage.getItem('system_id') || defaultSettings.systemId;
}

export function setSystemId(id) {
  sessionStorage.setItem('system_id', id || defaultSettings.systemId);
}
