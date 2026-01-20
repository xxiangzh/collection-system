import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  getPaySerialList: `${finance}/paySerial/page`,
  getDetail: `${finance}/cashDep/detail`,
  add: `${finance}/cashDep/detail/add`,
  cancelConfirm: `${finance}/cashDep/detail/cancel`,
  confirm: `${finance}/cashDep/confirm`,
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
