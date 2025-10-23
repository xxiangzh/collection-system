import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  'set-red': 'chr/directInvalidConfirm',
  'charge-detail': 'chr/charge/getChargeDetails',
  'create-receipt': 'chr/receipt/create',
  // 'customer-list': 'chr/invoice/customer/list',
  'customer-list': 'spc/space/getCustomerInvoice',
  'charge-list': 'chr/invoice/charge/list',
  kplogin: 'chr/aisino/kplogin',
  'voucher-issue': 'chr/aisino/invoice/issue',
  redHedgePage: 'chr/redHedgePage',
  redHedgeConfirm: 'chr/redHedgeConfirm',
  invalidPage: 'chr/invalidPage',
  invalidConfirm: 'chr/invalidConfirm',
  cancelRedHedgePage: 'chr/cancelRedHedgePage',
  cancelRedHedgeConfirm: 'chr/cancelRedHedgeConfirm',
  invalidCheckPage: 'chr/invalidCheckPage',
  getCheckInfo: 'chr/charge/checkInfo',
  queryReceiptBySerialNo: 'chr/receipt/query/serial-no',
  invalidReceipt: 'chr/receipt/invalid',
  createReceipt: 'chr/receipt/createbysn',
  updateReceiptRemark: 'chr/receipt/updateReceiptRemark',
  invalidCheckPageBatch: 'chr/invalidCheckPageBatch',
  invalidConfirmBatch: 'chr/invalidConfirmBatch',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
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
