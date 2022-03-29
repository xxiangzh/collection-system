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
  getAddProjectList: 'cal/fee/odd/product/relation/page',
  getProductListByCategory: 'fee/product/odd/list',
  handleAddProject: 'cal/fee/odd/product/relation/save',
  handleUpdateProject: 'cal/fee/odd/product/relation/update',
  handleDeleteProject: 'cal/fee/odd/product/relation/batchDelete',
  getLinkProjectList: 'cal/fee/odd/product/relation/relationList',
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
