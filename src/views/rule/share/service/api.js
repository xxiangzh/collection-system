/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:19
 * @LastEditTime: 2021-10-09 17:50:27
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \project\PC\collection-system\src\views\rule\share\service\api.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  addRelation: 'shareRule/addRelation',
  getRelations: '/shareRule/getRelations',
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
