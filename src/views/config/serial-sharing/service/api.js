import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, oms } = service;

const urls = {
  adjustBail: 'sharing/adjustBail',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
  omsApi(data, type) {
    return request({
      url: `${oms}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
