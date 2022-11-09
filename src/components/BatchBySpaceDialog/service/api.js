import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  building: `${base}/fee/product/relation/building/page`,
  space: `${base}/fee/product/relation/room/page`,
  parkLot: `${core}/spc/parklot/page`,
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
