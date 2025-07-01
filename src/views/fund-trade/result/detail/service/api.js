import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  handDispose: `${finance}/recon/detail/handDispose`,
  cancel: `${finance}/recon/detail/cancel`,
  logList: `${finance}/log/recon/detail/list`,
  getPaySerial: `${finance}/recon/detail/getPaySerial`,
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
