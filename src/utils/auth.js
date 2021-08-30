import Cookies from 'js-cookie';
import defaultSettings from '@/configs/defaultSettings';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRzIjoiIiwidXNlckFnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV09XNjQpIEFwcGxlV2ViS2l0LzUzNy4zNiAoS0hUTUwsIGxpa2UgR2Vja28pIENocm9tZS85Mi4wLjQ1MTUuMTU5IFNhZmFyaS81MzcuMzYiLCJ0b2tlbiI6IiIsImhhc1NldFBhc3N3b3JkIjoiIiwic2VyaWFsVmVyc2lvblVJRCI6IiIsInN0YWdlIjoxLCJ1c2VyQ2FjaGVQT0pPIjoiIiwib25seUxvZ2luIjoiIiwiYWNjb3VudE9iaiI6IiIsInRlbmFudElkIjoiIiwiY2xpZW50IjoiV0VCIiwiZXhwIjoxNjMwMzQzOTMzLCJhY2NvdW50IjoiYmlkLUF1WVlhUXN0WEh2YXpRZ2I4MTU2NTgifQ.u82ahFDpvFR8tQeGRyJK7HT1FjpKgLIcn-nFa2LuNSmivA0lp4YnVHO14cryty_63erSCdhJh5FSCVtJsFxLtg';

export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue);
}

export function removeToken() {
  return Cookies.remove(TokenKey);
}

export function getSystemId() {
  return localStorage.getItem('system_id');
}

export function setSystemId(id) {
  localStorage.setItem('system_id', id || defaultSettings.systemId);
}
