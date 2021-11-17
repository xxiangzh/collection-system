/*
 * @Author: wyf
 * @Date: 2021-11-17 09:33:15
 * @LastEditTime: 2021-11-17 09:44:45
 * @LastEditors: Please set LastEditors
 * @Description: 全局通用接口
 * @FilePath: \collection-system\src\api\common.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

export async function getRandomCode(data) {
  return request({
    url: `${base}/cal/fee/odd/product/getCode`,
    method: 'post',
    data,
  });
}
