import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  batchDetail: `${finance}/recon/batch/detail`,
  errorCollect: `${finance}/recon/batch/errorCollect`,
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
