import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { oms } = service;

const urls = {
  updatePayRequestFail: 'pay/updatePayRequestFail',
  updatePayRequestFailCount: 'pay/updatePayRequestFailCount',
};

export default {
  omsApi(data, type) {
    return request({
      url: `${oms}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
