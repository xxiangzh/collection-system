/*
 * @Author: your name
 * @Date: 2021-12-01 17:57:32
 * @LastEditTime: 2021-12-08 17:11:00
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\config\category\sporadic-config\service\api.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  childrenList: 'fee/product/listByProjectId',
  updateProduct: 'fee/product/update',
  saveProduct: 'fee/product/save',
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
