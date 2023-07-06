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
  // 查询合同预收账户详细信息
  advanceContractDetails: 'chr/advanceaccount/details/contract',
  // 查询预收账户流水
  advanceDetailsHistory: 'chr/advanceaccount/history',
  // 预收余额退款
  withdraw: 'chr/advanceaccount/withdraw/contract',
  transfer: 'chr/advanceaccount/transfer',
  adjustProductAmount: 'receivable/adjust/one/byRelationOrderId',
  // 反冲
  batchRecoilSave: 'contract/recoil',
  getRecoil: 'contract/getRecoil',
  // 通知单
  paymentNoticePreview: 'contract/common/overView2/paymentnoticepreview',
  paymentNoticeGenerate: 'contract/common/overView2/paymentnoticegenerate',
  paymentNoticePush: 'contract/common/overView2/paymentnoticepush',
  // 获取所有可生成应收合同信息（弹窗下拉列表用）
  queryAllContract: 'contract/common/overView2/queryAllContract',
  // 查询多合同收费项配置信息（选择下拉列表后查询展示的内容）
  mutiContract: 'contract/common/overView2/prductList/mutiContract',
  // 多经提前生成应收
  contractCreate: 'receivable/future/contract-create',
  // 所有合同列表
  multiList: 'contract/multi/list',
  rentList: 'contract/rent/list',
  // 套打
  contractnoticebatchprint: 'contractnoticebatchprint',
  // 根据物业项目ID获取收费明细配置接口
  getConfigByProjectId: 'config/charge/bill/getByProjectId',
  // 批量生成
  batchCreateMulti: 'contract/common/genrecmanually',
  // 获取违约金配置
  getPenalConfigByProjectId: 'penalConfig/getConfigByProjectId',
  // 获取各收费项本月违约金
  getDeductAmount: '/penal/getDeductAmount',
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
