import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance, config } = service;

const urls = {
  handSync: `${finance}/fund/serial/init/handSync`,
  bankInfoList: `${config}/tools/bankInfo/list`,
  getPaySerialList: `${finance}/claim/getPaySerialList`,
  getRefundSerialList: `${finance}/claim/getRefundSerialList`,
  projectAssign: `${config}/tools/bankInfo/projectAssign`,
  getFeeList: `${finance}/claim/getFeeList`,
  submit: `${finance}/claim/submit`,
  getClaimDetailList: `${finance}/claim/getClaimDetailList`,
  cancelClaim: `${finance}/claim/cancel`,
  statsCount: `${finance}/fund/alloc/statsCount`,
  autoClaim: `${finance}/claim/autoClaim`,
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
