/*
 * @Author: liying
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, oms } = service;

const urls = {
  arrearsDetailTable: 'arrears/detail',
  arrearsPrint: 'arrears/print',
  advanceDetails: 'chr/advanceaccount/details',
  advanceDetailsHistory: 'chr/advanceaccount/history',
  advancePay: 'chr/advanceaccount/charge',
  getLiquidated: 'penal/queryByChargeObject',
  getLiquidatedDetail: 'penal/amount/detail',
  getReceivableMonthTotal: 'receivable/overview/bill',
  adjustProductAmount: 'receivable/adjust/one/byRelationOrderId',
  adjustLiquidated: 'penal/reduction',
  getInitAmount: 'receivable/getOne',
  detailFeeList: 'fee/product/relation/detailForRec',
  recoil: 'recoil',
  chargeObjList: 'fee/product/relation/room/list',
  calProductAmount: 'meter/house/reading/calProductAmount',
  sectionCreate: 'receivable/section/create',
  wholeCreate: 'receivable/whole/create',
  batchCreate: 'receivable/batch-create',
  handworkInput: 'meter/house/reading/handwork/input',
  missing: 'receivable/overview/normal/missing',
  paymentNoticePreview: 'receivable/overview/normal/paymentnoticepreview',
  paymentNoticeGenerate: 'receivable/overview/normal/paymentnoticegenerate',
  paymentNoticePush: 'receivable/overview/normal/paymentnoticepush',
  withdraw: 'chr/advanceaccount/withdraw',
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
  omsReq(data, type) {
    return request({
      url: `${oms}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
