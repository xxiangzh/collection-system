import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, oms, portal, core } = service;

const urls = {
  bill: `${base}/receivable/overview/bill`,
  chargeObjList: `${base}/fee/product/relation/room/list`,
  getSerialNo: '/bop-id-generator/serial/get/SERIAL_NO/1',
  payRequest: `${oms}/pay/request`,
  getListTenant: `${portal}/open/login/listTenant`,
  getOwnerListTenant: `${portal}/open/login/ownerListTenant`,
  switchTenant: `${portal}/open/login/switchTenant`,
  projectListByCurrentOwner: `${core}/org/project/listByCurrentOwner`,
  buildingsListByCurrent: `${core}/spc/building/listByCurrentOwner`,
  userHouse: `${core}/udauth/userHouse`,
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
