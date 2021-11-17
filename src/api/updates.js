/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:31:55
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 15:27:53
 * @Description: 修改模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'charge-type': 'fee/category/update',
  'receivable-meter': 'dvc/meter/reading/update',
  'receivable-config': 'receivable/config/update',
  'receivable-adjust': 'receivable/adjust/red',
  'receivable-detail': 'receivable/adjust/one',
  'share-way': '/shareRule/update',
  'falsify-detail': 'penal/batchReduction',
  'config-sporadic-config-category': 'cal/fee/odd/category/update',
  'config-sporadic-config-product': 'cal/fee/odd/product/update',
};

export default {
  update(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
