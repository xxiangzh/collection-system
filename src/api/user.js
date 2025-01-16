/*
 * @Author: LenGxin
 * @Date: 2021-07-20 18:06:03
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-20 18:11:21
 * @Description: 用户信息
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { portal } = service;

export default {
  userInfo(params = {}) {
    return request({
      url: `${portal}/personal/profile/get`,
      method: 'post',
      params: {
        ...params,
        timestamp: Date.now(),
      },
    });
  },
  menuData(data) {
    return request({
      url: `${portal}/portal/resource/treeByApp`,
      method: 'post',
      data,
    });
  },
  // 获取按钮权限
  buttonAuthByApp(data) {
    return request({
      url: `${portal}/portal/resource/buttonAuthByApp`,
      method: 'post',
      data,
    });
  },
  //  退出登录
  logout(data) {
    return request({
      url: `${portal}/open/login/logout`,
      method: 'post',
      data,
    });
  },
  // 获取客户端IP
  getClientIP(data) {
    return request({
      baseURL: '/sohu-api',
      url: `/sohu-api/cityjson?ie=utf-8`,
      method: 'post',
      data,
    });
  },
};
