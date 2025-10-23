import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { review } = service;

const urls = {
  getConfigMapping: 'item/getConfigMapping',
  detail: 'item/detail',
  approveItem: 'item/approveItem',
  approveBathItem: 'item/approveBathItem',
};

export default {
  reviewApi(data, type) {
    return request({
      url: `${review}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
