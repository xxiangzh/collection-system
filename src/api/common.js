/*
 * @Author: wyf
 * @Date: 2021-11-17 09:33:15
 * @LastEditTime: 2021-11-17 18:02:56
 * @LastEditors: Please set LastEditors
 * @Description: 全局通用接口
 * @FilePath: \collection-system\src\api\common.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

// 获取随机编码
export async function getRandomCode(data) {
  return request({
    url: `${base}/cal/fee/odd/product/getCode`,
    method: 'post',
    data,
  });
}

// 获取当前用户物业项目列表（输入框，模糊搜索）
export async function getProjectListByInput(data) {
  return request({
    url: `${core}/org/project/listByCurrentEmployee`,
    method: 'post',
    data,
  });
}
