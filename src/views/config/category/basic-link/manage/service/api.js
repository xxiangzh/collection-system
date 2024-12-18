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

const { base, core } = service;

const urls = {
  buildingTable: 'fee/product/relation/manage/building/page',
  roomTable: 'fee/product/relation/manage/chargeobject/page',
  isRelationProductList: 'fee/product/relation/manage/page',
  batchManage: 'fee/product/relation/manage',
  detailForRecList: 'fee/product/relation/detailForRecList', // 获取收费项列表
  calProductAmount: 'meter/house/reading/calProductAmount',
  handworkInput: 'meter/house/reading/handwork/input',
  batchCancel: 'fee/product/relation/mapper/cancelBatch',
};

// 需要请求上次请求的接口集合
const cancelList = ['isRelationProductList'];

export default {
  cancel: () => {},
  baseApi(data, type) {
    if (type === 'buildingTable' && !data.projectId) {
      return {
        data: [],
      };
    }
    cancelList.includes(type) && this.cancel && this.cancel();
    const cancelConfig = cancelObj(type, cancelList, this);

    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...cancelConfig,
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
