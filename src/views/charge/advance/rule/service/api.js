import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  ruleSave: 'chr/advancerule/batchSetk',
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
