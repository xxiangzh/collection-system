import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  modifyLogs: 'urge/smsCombine/log/modify',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${idc}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
