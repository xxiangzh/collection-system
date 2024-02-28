import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  getReduce: 'urge/collectionTask/getReduce',
  getreducebyid: 'urge/collectionTask/getreducebyid',
  generate: 'urge/receivableObject/collection/sms/content',
  export: 'urge/collectionTask/downloadByReceivableObject',
  record: 'urge/collectionTask/page',
  taskRecord: 'urge/task/pcPage',
  detail: 'urge/billDetails/query',
  querybyreduceid: 'urge/bill/querybyreduceid',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${idc}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
  exportApi(data, type) {
    return request({
      url: `${idc}/${urls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
    });
  },
};
