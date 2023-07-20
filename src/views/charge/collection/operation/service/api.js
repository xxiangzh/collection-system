import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  getShopName: 'config/collection/config/listForProject',
  manual: 'chr/collection/manual',
  manualElink: 'chr/collection/manual/elink',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      ...configParams,
      data,
    });
  },
  exportApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
      responseType: 'blob',
    });
  },
};
