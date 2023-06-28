import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  collectionRecord: `${idc}/urge/collectionTask/printByReceivableObject`,
  collectionLetter: `${idc}/urge/collectionLetter/getHtmlContent`,
};

export default {
  baseApi(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
