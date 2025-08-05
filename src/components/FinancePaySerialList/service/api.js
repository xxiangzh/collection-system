import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  getPaySerialList: `${finance}/claim/getPaySerialList`,
  getRefundSerialList: `${finance}/claim/getRefundSerialList`,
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
