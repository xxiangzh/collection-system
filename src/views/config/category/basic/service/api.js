/*
 * @Author: liying
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  feeProductList: 'fee/product/list',
  addChild: 'fee/product/save',
  editChild: 'fee/product/update',
  linkObject: 'fee/product/relation/object/page',
  linkSave: 'fee/product/relation/mapper/cover',
  deleteChildRow: 'fee/product/delete',
  priceLog: 'fee/product/modifyLog/list',
  relInfo: 'fee/product/relInfo/list',
  relationManage: 'fee/product/relation/manage/withIndependentTime',
  multiCancel: 'fee/product/relation/mapper/cancel',
  errorUpdateStatus: 'receivable/error/update/status',
  moveProductCateBatch: 'fee/product/moveProductCateBatch',
  categoryFrozenSwitch: 'fee/category/frozenSwitch',
  productFrozenSwitch: 'fee/product/frozenSwitch',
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
};
