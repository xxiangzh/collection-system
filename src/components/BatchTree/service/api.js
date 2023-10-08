import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  chargeObjList: 'fee/product/relation/room/list',
  chargeobjectlist: `fee/product/relation/chargeobject/list`,
  getPublicAreaList: 'psn/renter/relation/publicAreaForOdd',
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
