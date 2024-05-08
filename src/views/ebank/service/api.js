import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, oms, portal } = service;

const urls = {
  bill: `${base}/receivable/overview/bill`,
  chargeObjList: `${base}/fee/product/relation/room/list`,
  getSerialNo: '/bop-id-generator/serial/get/SERIAL_NO/1',
  payRequest: `${oms}/pay/request`,
  getListTenant: `${portal}/open/login/listTenant`,
  switchTenant: `${portal}/open/login/switchTenant`,
};

export default {
  fetch(data, type, configParams = {}) {
    return request({
      url: urls[type],
      method: 'post',
      data,
      ...configParams,
    });
  },
};
