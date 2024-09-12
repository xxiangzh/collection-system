import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  productNamesDetail: 'chr/receipt/getReceiptDetails',
  invalidReceipt: 'chr/receipt/invalid',
  createReceipt: 'chr/receipt/createbysn',
  receiptPage: 'chr/receipt/page',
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
