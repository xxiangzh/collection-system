import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance, config, aep } = service;

const urls = {
  bankInfoList: `${config}/tools/bankInfo/list`,
  projectAssign: `${config}/tools/bankInfo/projectAssign`,
  getFeeList: `${finance}/claim/getFeeList`,
  submit: `${finance}/claim/submit`,
  getClaimDetailList: `${finance}/claim/getClaimDetailList`,
  cancelClaim: `${finance}/claim/cancel`,
  statsCount: `${finance}/fund/alloc/statsCount`,
  autoClaim: `${finance}/claim/autoClaim`,
  outClaimBatch: `${finance}/claim/outClaimBatch`,
  bxfkSubmit: `${finance}/claim/bxfkClaim`,
  batchCancelClaim: `${finance}/claim/cancelBatch`,
  existAccounting: `${aep}/paySerial/existAccounting`,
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
