import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { review } = service;

const urls = {
  checkExistApproval: 'item/checkExistApproval',
};

export default {
  reviewApi(data, type) {
    return request({
      url: `${review}/${urls[type]}`,
      method: 'post',
      data,
      noShowErrorMes: true,
    });
  },
};
