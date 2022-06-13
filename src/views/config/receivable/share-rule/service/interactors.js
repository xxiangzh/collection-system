/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:33
 * @LastEditTime: 2021-11-30 15:27:17
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 */
import { Message } from 'element-ui';
import Api from './api';

/**
 * 获取dialog中tableData
 */
export async function getTableData(params, urlName) {
  try {
    const { data } = await Api.baseApi(params, urlName);
    return data;
  } catch (error) {
    return { records: [], total: 0 };
  }
}

/**
 * 保存新增分摊对象/分摊仪表
 */
export async function saveAddRelation(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  Message.success('添加成功');
  return data;
}

/**
 * 删除关联分摊对象/仪表
 */
export async function delRelateItem(params, urlName) {
  const { data } = await Api.baseApi(params, urlName);
  Message.success('删除成功');
  return data;
}

/**
 * 删除关联分摊对象/仪表
 */
export async function handleSetWeight(params) {
  const { data } = await Api.baseApi(params, 'handleSetWeight');
  Message.success('设置成功');
  return data;
}

export async function fetch(params, type, configParams = {}) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params }, type, configParams);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
