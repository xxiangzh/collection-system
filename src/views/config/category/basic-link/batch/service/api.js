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
  buildingTable: 'fee/product/relation/building/page',
  roomTable: 'fee/product/relation/chargeobject/page',
  roomCancelTable: 'fee/product/relation/room/cancel/page',
  parkIotTableCancel: 'fee/product/relation/parklot/page',
  // parkIotTableBatch: 'spc/parklot/page',
  // productsTable: 'fee/category/option/fee/categories-products',
  productDetailList: 'fee/product/details/list',
  isRelationProductList: 'fee/product/relation/details/list',
  relation: 'fee/product/relation/mapper',
  cancelRelation: 'fee/product/relation/mapper/cancel',
};

export default {
  baseApi(data, type) {
    if (type === 'buildingTable' && !data.projectId) {
      return {
        data: [],
      };
    }
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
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
