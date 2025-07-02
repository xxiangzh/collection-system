import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  detailPage: `${finance}/recon/batch/init/detailPage`,
  detailStatsAmount: `${finance}/recon/batch/init/detailStatsAmount`,
  handRetry: `${finance}/recon/serial/init/handRetry`,
  handRetryRecon: `${finance}/recon/serial/init/handRetryRecon`,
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
