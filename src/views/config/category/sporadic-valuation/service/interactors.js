import { Message } from 'element-ui';
import { getProjectListByInput } from '@/api/common';
import Api from './api';

// /**
//  * 子类型详情
//  * @id 子类型id
//  */
// export async function getShareStatistics(params) {
//   const { data } = await Api.baseApi(params, 'getShareStatistics');
//   return data;
// }

// export async function generateShare(params) {
//   const { data } = await Api.baseApi(params, 'generateShareDetail');
//   Message.success('操作成功');
//   return data;
// }

/**
 * 获取物业项目列表 输入框进行模糊搜索
 * @name 项目名称
 */

export async function getProjectList(params) {
  const { data } = await getProjectListByInput(params);
  return data;
}

/**
 * 确认添加项目整体保存 默认参数
//  * @name 项目名称
 */
export async function addProjectBatch(params) {
  const { data } = await Api.baseApi(params, 'generateShareDetail');
  Message.success('操作成功');
  return data;
}

/**
 * 获取收费项列表
//  * @categoryId 类别id
 */
export async function getProductList(params) {
  const { data } = await Api.baseApi(params, 'getProductListByCategory');
  return data;
}
