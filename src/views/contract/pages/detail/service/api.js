import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { core } = service;

const urls = {
  renterSave: 'psn/renter/save',
};

export default {
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
