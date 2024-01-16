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
  lockDetail: 'meter/share/reading/lock/detail',
  lock: 'meter/share/reading/lock',
  // receivableDetail: 'meter/reading/generate/receivable/details',
  // receivable: 'meter/reading/generate/receivable',
  unlock: 'meter/share/reading/unlock',
  calProductAmount: 'meter/share/reading/calProductAmount',
  initShareMeter: 'meter/share/reading/initShareMeter',
  updateReceivable: 'meter/share/reading/updateReceivable',
  updateMeterReadingNoZero: 'meter/share/reading/updateMeterReadingNoZero',
  updatePriorPeriodReading: 'meter/share/reading/updatePriorPeriodReading',
  updateShareMeterReadingConfirm: 'meter/share/reading/updateShareMeterReadingConfirm',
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
