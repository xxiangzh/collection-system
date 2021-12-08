import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'charge-collection-sign': 'chr/collectioncontract/logs',
  'charge-advance-flow': 'chr/advance/logs',
  'share-rule': '/shareRule/operationlog',
  'charge-monthclose': 'chr/monthclose/logs',
};

export default {
  logs(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
