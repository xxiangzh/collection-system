/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:33
 * @LastEditTime: 2021-11-23 18:10:44
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 */
import { Message } from 'element-ui';
import Api from './api';

// /**
//  * 获取已关联分摊仪表
//  */
// export async function getRelatedMeterPage(params) {
//   try {
//     const {
//       data: { records, total },
//     } = await Api.baseApi(params, 'getRelatedMeter');
//     return { records, total };
//   } catch (error) {
//     return { records: [], total: 0 };
//   }
// }
// /**
//  * 获取待关联分摊仪表
//  */
// export async function getOriginMeter(params) {
//   try {
//     const {
//       data: { records, total },
//     } = await Api.baseApi(params, 'getOriginMeter');
//     return { records, total };
//   } catch (error) {
//     return { records: [], total: 0 };
//   }
// }

// /**
//  * 获取待关联分摊仪表
//  */
// export async function getRelatedObjPage(params) {
//   try {
//     const {
//       data: { records, total },
//     } = await Api.baseApi(params, 'getRelatedObjPage');
//     return { records, total };
//   } catch (error) {
//     return { records: [], total: 0 };
//   }
// }
/**
 * 获取dialog中tableData
 */
export async function getTableData(params, urlName) {
  try {
    const {
      data: { records, total },
    } = await Api.baseApi(params, urlName);
    return { records, total };
  } catch (error) {
    return { records: [], total: 0 };
  }
}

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
