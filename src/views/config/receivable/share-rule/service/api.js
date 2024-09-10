/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:19
 * @LastEditTime: 2023-01-18 14:12:44
 * @LastEditors: caihuijie
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\rule\share\service\api.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  getRelatedMeter: 'shareRule/getRelatedMeterPage', // 已关联的/shareRule/getRelatedMeterPage
  getOriginMeter: 'shareRule/getOriginalMeterPage', // 所有的(未关联的)
  getRelatedObjPage: 'shareRule/getRelatedObjPage', // 已关联对象
  getOriginalObjPage: 'shareRule/getOriginalObjPage', // 待关联对象
  addRelation: 'shareRule/addRelatedObj',
  deleteRelatedObj: 'shareRule/deleteRelatedObj',
  // 添加和删除仪表
  addRelatedMeter: 'shareRule/addRelatedMeter',
  delRelatedMeter: 'shareRule/deleteRelatedMeter',
  handleSetWeight: 'shareRule/auto/rate/set',
  getAutoRadioSet: 'shareRule/auto/rate/query', // 获取自动计算系数设置参数
  updateHandRate: 'shareRule/updateHandRate',
  getPrice: 'cal/shareRulePriceList',
  // 分摊方案单价
  shareRulePriceDelete: 'cal/shareRulePriceDelete', // 分摊方案单价删除
  shareRulePriceList: 'cal/shareRulePriceList', // 分摊方案单价列表
  shareRulePriceSave: 'cal/shareRulePriceSave', // 分摊方案单价保存

  shareRuleObjOperate: 'shareRule/shareRuleObjOperate',
  shareRuleObjWeightSave: 'shareRule/shareRuleObjWeightSave',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
