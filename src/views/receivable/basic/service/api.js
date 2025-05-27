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
  arrearsDetailTable: 'arrears/detail',
  arrearsPrint: 'arrears/print',
  advanceDetails: 'chr/advanceaccount/details',
  advanceDetailsList: 'chr/advanceaccount/detailsList',
  advanceDetailsHistory: 'chr/advanceaccount/history',
  getLiquidated: 'penal/queryByChargeObject',
  adjustProductAmount: 'receivable/adjust/one/byRelationOrderId',
  getInitAmount: 'receivable/getOne',
  detailFeeList: 'fee/product/relation/detailForRec',
  batchRecoilSave: 'batch/recoil',
  chargeObjList: 'fee/product/relation/room/list',
  calProductAmount: 'meter/house/reading/calProductAmount',
  sectionCreate: 'receivable/section/create',
  wholeCreate: 'receivable/whole/create',
  batchCreate: 'receivable/batch-create',
  handworkInput: 'meter/house/reading/handwork/input',
  paymentNoticePreview: 'receivable/overview/normal/paymentnoticepreview',
  paymentNoticeGenerate: 'receivable/overview/normal/paymentnoticegenerate',
  paymentNoticePush: 'receivable/overview/normal/paymentnoticepush',
  withdraw: 'chr/advanceaccount/withdraw',
  transfer: 'chr/advanceaccount/transfer',
  transferOtherRoom: 'chr/advanceaccount/crossRoomTransfer',
  supplementCreate: 'receivable/supplement-create',
  futureCreate: 'receivable/future-create',
  getRecoil: 'getRecoil',
  getPublicAreaRecoil: 'publicArea/getRecoil',
  listbycustomernew: '/spc/space/listbycustomernew',
  // 根据物业项目ID获取收费明细配置接口
  getConfigByProjectId: 'config/charge/bill/getByProjectId',
  // 获取违约金配置
  getPenalConfigByProjectId: 'penalConfig/getConfigByProjectId',
  // 获取各收费项本月违约金
  getDeductAmount: '/penal/getDeductAmount',
  billpushsingle: 'receivable/overview/normal/billpushsingle',
  getRec: 'fee/product/relation/listforbatch',
  billforadjust: 'receivable/overview/billforadjust',
  // 应收调整根据明细列表调整
  adjustBatch: 'receivable/adjust/batch/byRelationOrderId',
  batchReduction: 'penal/batchReduction',
};

// 需要请求上次请求的接口集合
const cancelList = ['getRecoil', 'getRec'];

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
  coreApi(data, type, configParams = {}) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
