import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance, config } = service;

const urls = {
  handSync: `${finance}/fund/serial/init/handSync`,
  bankInfoList: `${config}/tools/bankInfo/list`,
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
