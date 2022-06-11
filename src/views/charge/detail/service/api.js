import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'set-red': 'chr/charge/redHedge',
  'charge-detail': 'chr/receipt/getReceiptDetails',
  'create-receipt': 'chr/receipt/create',
  'customer-list': 'chr/invoice/customer/list',
  'charge-list': 'chr/invoice/charge/list',
  kplogin: 'chr/aisino/kplogin',
  'voucher-issue': 'chr/aisino/invoice/issue',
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
