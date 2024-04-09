import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  reconciliationExport: 'reconciliationExport',
};

export default {
  exportApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
    });
  },
};
