import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  getShopName: 'config/collection/config/listForProject',
  manual: 'chr/collection/manual',
  manualElink: 'chr/collection/manual/elink',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
  exportApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
    });
  },
};
