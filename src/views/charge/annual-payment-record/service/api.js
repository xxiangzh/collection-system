import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  change: 'actRecord/received',
  houseList: 'actConfig/houseList',
  getAdvance: 'actCharge/getAdvance',
  getBill: 'actCharge/getBill',
  saveAdvance: 'actCharge/saveAdvance',
  inputCharge: 'actCharge/inputCharge',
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
