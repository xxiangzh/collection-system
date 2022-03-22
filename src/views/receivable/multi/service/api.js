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
  // 实收总额
  chargeAmount: 'contract/common/overView/chargeAmount/list',
  // 合同总额
  contractAmount: 'contract/common/overView/contractAmount/list',
  // 本月欠费
  currentMonthOwingAmount: 'contract/common/overView/currentMonthOwingAmount/list',
  // 往月欠费
  pastOwingAmount: 'contract/common/overView/currentMonthOwingAmount/list',
  // 应收总额
  receiveAmount: 'contract/common/overView/receiveAmount/list',
  // 违约金
  totalPenaltyAmount: 'contract/common/overView/penaltyAmountList/list',
  // 未收合计
  uncollected: 'contract/common/overView/totalOwingAmountList/list',
  // 合同多经收款-账单支付请求
  requestPayContractBill: 'chr/charge/requestPayContractBill',
  // 查询合同预收账户详细信息
  advanceContractDetails: 'chr/advanceaccount/details/contract',
  // 查询预收账户流水
  advanceDetailsHistory: 'chr/advanceaccount/history',
  // 合同预缴请求
  advanceCharge: 'chr/advanceaccount/charge/contract',
  // 应收总揽详情
  detail: 'contract/common/overView2/contractOverViewDetail',
  // 应收调整
  adjust: 'receivable/adjust/one/byRelationOrderId',
  // 违约金减免
  reduction: 'penal/reduction',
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
