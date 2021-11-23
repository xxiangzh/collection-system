import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  childrenList: 'cal/fee/odd/product/list',
  updateProduct: 'cal/fee/odd/product/update',
  saveProduct: 'cal/fee/odd/product/save',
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
