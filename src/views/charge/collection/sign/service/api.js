import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  details: 'chr/collectioncontract/details',
  collectionConfigDetail: 'config/collection/config/listForProject',
  cancel: 'chr/collectioncontract/cancel',
  getVerifyCode: 'chr/charge/verify/getVerifyCode',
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
