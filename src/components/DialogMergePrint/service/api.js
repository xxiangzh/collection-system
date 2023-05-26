import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  // 根据客户信息查询空间列表(new)
  listbyname: 'spc/space/listbyname',
  // 缴费通知单合并打印
  combinedpreview: 'receivable/overview/normal/combinedpreview',
  // 缴费通知单合并打印
  modifycombinednotice: 'receivable/overview/normal/modifycombinednotice',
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
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
