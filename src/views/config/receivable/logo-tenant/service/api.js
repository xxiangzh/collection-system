import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  save: 'config/logo/relation/save',
  detail: 'config/logo/relation/getProjectDetail',
  allocate: 'config/logo/relation/logoAllocate',
  getAllocateProject: 'config/logo/relation/getAllocateProject',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
