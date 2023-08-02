import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  active: 'clear-defendant-detail/active', // 涉诉客户激活
  inactive: 'clear-defendant-detail/inactive', // 涉诉客户失效
  addbyimport: 'clear-defendant-detail/addbyimport', // 涉诉客户批量导入
  log: 'clear-defendant-detail/log', // 涉诉日志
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
