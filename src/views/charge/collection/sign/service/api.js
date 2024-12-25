import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  details: 'chr/collectioncontract/details',
  collectionConfigDetail: 'config/collection/config/listForProject',
  cancel: 'chr/collectioncontract/removeHouse',
  restore: 'chr/collectioncontract/restoreSigned',
  getVerifyCode: 'chr/charge/verify/getVerifyCode',
  collectionProductList: 'fee/product/relation/product/list/collection',
  saveContract: 'chr/collectioncontract/saveContract',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
