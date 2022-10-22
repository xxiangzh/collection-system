import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  batchTableList: '/penal/batchReductionCalculation',
  batchSave: 'penal/batchReductionSave',
  batchTotal: 'penal/statistics',
  batchReduction: 'penal/batchReduction',
  penalList: 'penal/deductlist',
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
