import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  upload: `${idc}/urge/collectionLetter/upload/attach`,
  batchUpload: `${idc}/urge/collectionLetter/upload/attach/batch`,
  printLetters: `${idc}/urge/collectionLetter/print/batch`,
  createOrder: `${idc}/urge/collectionLetter/express/createOrder`,
  queryWaybill: `${idc}/urge/collectionLetter/express/waybill`,
  printWaybill: `${idc}/urge/collectionLetter/print/wayBill/batch`,
  generate: `${idc}/urge/collectionLetter/manual/generate`,
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
