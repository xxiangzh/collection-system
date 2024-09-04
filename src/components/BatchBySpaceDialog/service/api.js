import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  building: `${base}/fee/product/relation/building/page`,
  space: `${base}/fee/product/relation/room/page`,
  chargeObjList: `${base}/fee/product/relation/room/list`,
  parkLot: `${core}/spc/parklot/page`,
  recoilSpace: `${base}/fee/product/relation/chargeobject/page`,
  recoilParkLot: `${base}/fee/product/relation/chargeobject/page`,
  publicArea: `${base}/fee/product/relation/room/page`,
};

export default {
  fetch(data, type) {
    return request({
      url: urls[type],
      method: 'post',
      data,
    });
  },
};
