import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance, config, core } = service;

const urls = {
  handSync: `${finance}/fund/serial/init/handSync`,
  bankInfoList: `${config}/tools/bankInfo/list`,
  projectAssign: `${config}/tools/bankInfo/projectAssign`,
  manual: `${finance}/claim/alloc/manual`,
  serial: `${finance}/claim/alloc/serial`,
  detail: `${finance}/claim/alloc/detail`,
  cancelAlloc: `${finance}/claim/alloc/cancel`,
  statsCount: `${finance}/fund/serial/statsCount`,
  getOrgList: `${core}/org/company/treePage`,
  getFundsTreeList: `${core}/org/employee/orgAuth/fundsTreeList`,
  autoAlloc: `${finance}/claim/alloc/autoAlloc`,
  manualBatch: `${finance}/claim/alloc/manualBatch`,
  bxfkAllocAndClaim: `${finance}/claim/alloc/bxfkAllocAndClaim`,
};

export default {
  baseApi(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
