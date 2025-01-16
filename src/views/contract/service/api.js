import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  'get-multi-no': 'contract/multi/getNo',
  'get-rent-no': 'contract/rent/getNo',
  'contract-multi-save': 'contract/multi/add',
  'contract-rent-save': 'contract/rent/add',
  logs: 'contract/common/logs',
  revisions: 'contract/common/revisions',
  terminate: 'contract/common/terminate',
  contractDetail: 'contract/common/details',
  update: 'contract/common/update',
  renew: 'contract/common/renew',
  modify: 'contract/common/modify',
  check: 'contract/check/check',
  recheck: 'contract/check/recheck',
  renterAppend: 'psn/renter/relation/append',
  // listByChargeObjectList: 'contract/common/product/listByChargeObjectList',
  feeProductDetail: 'fee/product/details',
  dataRec: 'contract/common/manualCreateReceivable',
};

export default {
  urls,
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
