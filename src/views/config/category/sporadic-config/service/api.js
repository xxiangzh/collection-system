import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  childrenList: 'fee/product/odd/list',
  updateProduct: 'fee/product/update',
  saveProduct: 'fee/product/save',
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
