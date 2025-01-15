/*
 * @Author: liying
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  feeProductDetail: 'fee/product/details',
  isRelationProductTable: 'fee/product/relation/details',
  relationAppend: 'fee/product/relation/mapper',
  relationDelete: 'fee/product/relation/mapper/cancel',
  editStartTime: 'fee/product/relation/modifyReceivable',
  getArea: 'spc/space/getArea',
  getSubMeter: 'meter/house/reading/getSubMeter',
  getMeterList: 'fee/product/relation/getMeterList',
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
