import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  // 应收调整
  adjust: 'receivable/adjust/one/byRelationOrderId',
  // 违约金调整
  reduction: 'penal/reduction',
  // 多经收费详情
  multiDetail: 'contract/common/overView2/contractOverViewDetail',
  // 常规收费详情
  basicDetail: 'receivable/overview/bill',
  // 根据物业项目ID获取收费明细配置接口
  getConfigByProjectId: 'config/charge/bill/getByProjectId',
  // 获取零星收款单号列表
  listRefundingOdd: 'chr/charge/listRefundingOdd',
  // 获取违约金配置
  getPenalConfigByProjectId: 'penalConfig/getConfigByProjectId',
  // 账单明细
  billDetail: 'receivable/overview/bill/details',
  // 应收调整明细列表
  listbybill: 'receivable/adjust/listbybill',
  // 应收调整根据明细列表调整
  adjustBatch: 'receivable/adjust/batch/byRelationOrderId',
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
