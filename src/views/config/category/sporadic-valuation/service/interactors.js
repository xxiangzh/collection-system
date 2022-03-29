import { Message } from 'element-ui';
import { getProjectListByInput } from '@/api/common';
import Api from './api';

/**
 * 添加项目
 */

export async function getAddProjectList(params) {
  const { data } = await Api.baseApi(params, 'getAddProjectList');
  return data;
}

/**
 * 编辑项目
 */

export async function handleUpdateProject(params) {
  const { data } = await Api.baseApi(params, 'handleUpdateProject');
  Message.success('操作成功');
  return data;
}

/**
 * 编辑项目
 */

export async function handleDeleteProject(params) {
  const { data } = await Api.baseApi(params, 'handleDeleteProject');
  Message.success('操作成功');
  return data;
}

/**
 * 获取物业项目列表 输入框进行模糊搜索
 * @name 项目名称
 */

export async function getProjectList(params) {
  const { data } = await getProjectListByInput(params);
  return data;
}

export async function getLinkProjectList(params, type) {
  const { data } = await Api.baseApi(params, type);
  return data;
}

/**
 * 确认添加项目整体保存 默认参数
//  * @name 项目名称
 */
export async function addProjectBatch(params) {
  const { data } = await Api.baseApi(params, 'handleAddProject');
  if (data) {
    Message.error(data);
  } else {
    Message.success('添加成功');
  }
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
