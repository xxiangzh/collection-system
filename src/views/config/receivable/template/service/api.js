import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'enabled-template': 'tpl/disable',
  getProjectList: 'tpl/project/list',
  distributionTpl: 'tpl/distribution',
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
