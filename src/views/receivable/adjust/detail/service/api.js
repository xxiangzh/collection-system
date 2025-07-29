/*
 * @Author: liying
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { cancelObj } from '@/utils/pending';

const { base } = service;

const urls = {
  batchSave: 'receivable/adjust/batch/list/save',
  batchAdjustList: 'receivable/adjust/batch/list',
  getCustomerByChargeObject: 'receivable/adjust/getCustomerByChargeObject',
};

// 需要请求上次请求的接口集合
const cancelList = ['batchAdjustList'];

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
