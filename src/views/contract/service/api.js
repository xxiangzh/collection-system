import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'contract-multi-save': 'contract/multi/save',
  'contract-rent-save': 'contract/rent/save',
  logs: 'contract/common/logs',
  revisions: 'contract/common/revisions',
  terminate: 'contract/common/terminate',
  contractDetail: 'contract/common/details',
  update: 'contract/common/update',
  renew: 'contract/common/renew',
  modify: 'contract/common/modify',
  check: 'contract/check/check',
  recheck: 'contract/check/recheck',
};

export default {
  urls,
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
