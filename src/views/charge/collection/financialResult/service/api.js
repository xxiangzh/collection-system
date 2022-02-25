import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { oms } = service;

const urls = {
  financialCallback: 'open/pay/callback/elink',
};

export default {
  omsApi(data, type) {
    return request({
      url: `${oms}/${urls[type]}`,
      method: 'post',
      data,
      dataType: 'formData',
    });
  },
};
