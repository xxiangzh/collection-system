import Cookies from 'js-cookie';

const TokenKey = '@data_access_token';
const TokenValue =
  'eyJhbGciOiJIUzUxMiJ9.eyJ0ZW5hbnRJZCI6MCwiZXhwIjoxNjU4MjE3NDY1LCJ1c2VySWQiOjAsImFjY291bnQiOiJzdXBlcmFkbWluIiwiZW1haWwiOiIifQ.ca--XnX3RZy-P41TWRXeuGx0Syd-Cj9gi-QvDJ_WDc3J9_IeNeQ73QgV9ZqEsc0jyTYUvAYEMnAYu1IjI2OcoQ';

export function getToken() {
  return Cookies.get(TokenKey);
}

export function setToken(token) {
  return Cookies.set(TokenKey, token || TokenValue);
}

export function removeToken() {
  return Cookies.remove(TokenKey);
}
