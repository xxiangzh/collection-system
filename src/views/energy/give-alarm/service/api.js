import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  logList: 'engy/reading/logList',
  recheckPre: 'engy/reading/recheck/pre',
  recheckConfirm: 'engy/reading/recheck/confirm',
  recheckPreBatch: 'engy/reading/recheck/preBatch',
  recheckConfirmBatch: 'engy/reading/recheck/confirmBatch',
  checkMulti: 'engy/reading/checkMulti',
  editReading: 'engy/reading/updateReadingForRec',
  buzTypeStateStatistics: 'engy/reading/buzTypeStateStatistics',
  forceBatch: 'engy/reading/recheck/forceBatch',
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
