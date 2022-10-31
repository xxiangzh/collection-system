import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  'set-red': 'chr/charge/redHedge',
  'charge-detail': 'chr/charge/getChargeDetails',
  'create-receipt': 'chr/receipt/create',
  // 'customer-list': 'chr/invoice/customer/list',
  'customer-list': 'spc/space/getCustomerInvoice',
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
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
