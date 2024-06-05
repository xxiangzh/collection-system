/*
 * @Author: liying
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  details: 'config/charge/config/details',
  applyProject: 'config/charge/config/apply-project',
  applyProjectList: 'config/charge/config/apply-project-list',
  sharingList: 'config/charge/config/sharingList',
  sharingSave: 'config/charge/config/sharingSave',
  unapplyProjectList: 'config/charge/config/unapply-project-list',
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
