import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  manualCheck: 'receivable/manualcheck',
  checkOne: 'chr/advanceaccount/deduct/retry/checkOne',
  feeProductDetail: 'fee/product/details',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
