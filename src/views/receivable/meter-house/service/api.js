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
  lockDetail: 'meter/house/reading/lock/detail',
  lock: 'meter/house/reading/lock',
  receivableDetail: 'meter/reading/generate/receivable/details',
  receivable: 'meter/reading/generate/receivable',
  unlock: 'meter/house/reading/unlock',
  importSave: 'meter/house/reading/import/save',
  calProductAmount: 'meter/house/reading/calProductAmount',
  submeterlist: 'meter/house/reading/submeterlist',
  houseSubMeterList: 'meter/house/reading/houseSubMeterList',
  readingLog: 'meter/house/reading/getMeterReadingLog',
  getPriorPeriodReading: 'meter/house/reading/getPriorPeriodReading',
  getRec: 'receivable/meterReading-create',
  adjustMeter: 'meter/house/reading/updateV2',
  readingRef: 'meter/house/reading/ref',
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
