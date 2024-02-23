import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  updateReceiptRemark: 'chr/receipt/updateReceiptRemark',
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
