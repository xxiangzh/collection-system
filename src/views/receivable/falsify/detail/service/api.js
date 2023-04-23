import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { cancelObj } from '@/utils/pending';

const { base } = service;

const urls = {
  batchTableList: '/penal/batchReductionCalculation',
  batchSave: 'penal/batchReductionSave',
  batchTotal: 'penal/statistics',
  batchReduction: 'penal/batchReduction',
  penalList: 'penal/deductlist',
};

// 需要请求上次请求的接口集合
const cancelList = ['penalList'];

export default {
  cancel: () => {},
  baseApi(data, type, configParams = {}) {
    cancelList.includes(type) && this.cancel && this.cancel();
    const cancelConfig = cancelObj(type, cancelList, this);

    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
      ...cancelConfig,
    });
  },
};
