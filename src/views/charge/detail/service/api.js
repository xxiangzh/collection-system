import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'set-red': 'chr/charge/redHedge',
  'charge-detail': 'chr/charge/getChargeDetails',
  'create-receipt': 'chr/receipt/create',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
