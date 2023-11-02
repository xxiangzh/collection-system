import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { portal } = service;

const urls = {
  wechatList: 'config/wechat/list',
};

export default {
  portalApi(data, type) {
    return request({
      url: `${portal}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
