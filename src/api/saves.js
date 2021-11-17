/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:31:55
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 15:27:44
 * @Description: 新增保存模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'charge-type': 'fee/category/save',
  'receivable-config': 'receivable/config/save',
  'share-way': 'shareRule/save',
  'config-sporadic-config-category': 'cal/fee/odd/category/save',
  'config-sporadic-config-product': 'cal/fee/odd/product/save',
};

export default {
  save(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
