/*
 * @Author: LenGxin
 * @Date: 2021-07-22 17:00:24
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-22 18:11:01
 * @Description: 统计模块
 */

import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  page: 'parkLot/getCount',
};

export default {
  statistic(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
