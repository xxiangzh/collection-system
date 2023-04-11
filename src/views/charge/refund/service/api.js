import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  confirmRefund: 'chr/charge/refund/disable',
  getRefundDetails: 'chr/charge/getRefundDetails',
  getCheckInfo: 'chr/charge/checkInfo',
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
