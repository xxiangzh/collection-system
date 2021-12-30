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
  omsReq: 'open/pay/request',
  getLiquidated: '',
  getReceivableMonthTotal: 'receivable/overview/normal/innerPage',
  // getReceivableMonthDetail: 'receivable/overview/listByChargeObjectAndMonth',
  adjustReceivable: 'receivable/adjust/one',
  adjustLiquidated: 'penal/reductionByReceivableId',
  setPay: 'chr/charge/setPaying',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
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
