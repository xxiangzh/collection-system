import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  upload: `${idc}/urge/collectionLetter/upload/attach`,
  batchUpload: `${idc}/urge/collectionLetter/upload/attach/batch`,
  printLetters: `${idc}/urge/collectionLetter/print/batch`,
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
