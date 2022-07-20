import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { ownerApp } = service;

const urls = {
  getCarCardInfo: `${ownerApp}/CarCard/getCarCardInfo`,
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
