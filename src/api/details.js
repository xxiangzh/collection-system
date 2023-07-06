/*
 * @Author: LenGxin
 * @Date: 2021-08-04 11:53:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-08-19 15:21:52
 * @Description: 详情模块
 */

import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { idc } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/details',
      'collection-strategy': 'urge/collectionRule/details',
      'sms-combination': 'urge/smsCombine/details',
    },
    idc
  )
);

export default {
  details(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
