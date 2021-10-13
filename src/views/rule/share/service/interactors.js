/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:33
 * @LastEditTime: 2021-10-09 17:51:32
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 */
import { Message } from 'element-ui';
import Api from './api';

/**
 * 保存新增分摊
 */
export async function saveAddRelation(params) {
  const { data } = await Api.baseApi(params, 'addRelation');
  Message.success('保存成功');
  return data;
}
/**
 * 保存新增分摊
 */
export async function getRelationsList(params) {
  const { data } = await Api.baseApi(params, 'getRelations');
  // Message.success('保存成功');
  return data;
}
