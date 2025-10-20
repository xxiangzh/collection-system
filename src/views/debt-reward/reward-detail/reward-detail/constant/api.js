import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  getCostDeductPreview: 'clear-debts-detail/getCostDeductPreview',
  costDeduct: 'clear-debts-detail/costDeduct',
  employeeList: 'org/employee/list',
  withdrawSettleList: 'clear-debts-detail/withdrawSettleList',
  withdrawSettleExe: 'clear-debts-detail/withdrawSettleExe',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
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
