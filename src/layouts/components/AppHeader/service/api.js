import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, phpApi } = service;

const urls = {
  dataCheck: 'data/dataCheckLog',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
  // 未读消息数
  getUnreadMessageCount(data, Wxmobile) {
    return request({
      url: `${phpApi}/user/Message/getUnreadMessageCount`,
      method: 'get',
      params: data,
      headers: {
        Wxmobile,
      },
    });
  },
  getMessageList(data, Wxmobile) {
    return request({
      url: `${phpApi}/user/Message/getMessageList`,
      method: 'get',
      params: data,
      headers: {
        Wxmobile,
      },
    });
  },
};
