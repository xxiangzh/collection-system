import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  getTotalRefundOddAmount: `${base}/chr/charge/totalRefundOddAmount`,
  getEstateDetail: `${base}/chr/charge/arrears/product`,
  totalRefundOdd: `${base}/chr/charge/totalRefundOdd`,
  getTotalRefundParkAmount: `${base}/chr/charge/totalRefundParkAmount`,
  totalRefundPark: `${base}/chr/charge/totalRefundPark`,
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
