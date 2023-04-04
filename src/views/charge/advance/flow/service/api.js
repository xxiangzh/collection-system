import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  // cancelCheck: 'chr/charge/cancelCheck',
  // check: 'chr/charge/check',
  redHedge: 'chr/charge/redHedge',
  advanceDetails: 'chr/charge/getAdvanceDetails',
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
