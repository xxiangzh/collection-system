import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { ownerApp, core } = service;

const urls = {
  getCarCardInfo: `${ownerApp}/CarCard/getCarCardInfo`,
  getCarSpace: `${core}/spc/space/getCarSpace`,
};

export default {
  req(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
