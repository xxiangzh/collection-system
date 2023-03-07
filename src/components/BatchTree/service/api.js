import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  chargeObjList: 'fee/product/relation/room/list',
  chargeobjectlist: `fee/product/relation/chargeobject/list`,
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
