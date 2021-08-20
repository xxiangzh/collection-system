/*
 * @Author: liying
 * @Date: 2021-07-07 10:31:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-23 15:08:11
 * @Description: select接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, config } = service;

export default {
  // 数据字典api
  dictList(data) {
    return request({
      url: `${config}/dictionary/items`,
      method: 'post',
      data,
    });
  },
  selectList(data) {
    return request({
      url: `${base}/position-fix/option/positions`,
      method: 'post',
      data,
    });
  },
};
