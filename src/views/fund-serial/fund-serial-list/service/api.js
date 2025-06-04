import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  handSync: `${finance}/fund/serial/init/handSync`,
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
