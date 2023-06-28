import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { core } = service;

const urls = {
  customerList: `${core}/spc/space/pagebycustomer`,
};

export default {
  baseApi(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
