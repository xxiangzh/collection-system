import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, oms } = service;

const urls = {
  adjustBail: 'sharing/adjustBail',
  balance: 'kuaiqian/hat/account/balance',
  merchantWithdraw: 'sharing/merchantWithdraw',
  personInfoList: 'serial/personInfoList',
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
