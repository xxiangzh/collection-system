import { Message } from 'element-ui';
import Api from './api';

/**
 * 子类型详情
 * @id 子类型id
 */
export async function getShareStatistics(params) {
  const { data } = await Api.baseApi(params, 'getShareStatistics');
  return data;
}

export async function generateShare(params) {
  const { data } = await Api.baseApi(params, 'generateShareDetail');
  Message.success('操作成功');
  return data;
}
/**
 * 生成应收明细
 * @projectId 项目id
 * @receivableDate 月份
 */
export async function generateShareDetail(params) {
  await Api.baseApi(
    {
      projectId: params.projectId,
      receivableDate: params.receivableDate,
    },
    'generateShareDetail'
  );
  Message.success('操作成功');
}

// 获取当前月
export function getDefaultDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  return `${year}-${month}`;
}

// /**
//  * 关联详情
//  * @chargeObjectId 关联对象id
//  * @chargeObjectType 关联对象类型
//  * @projectId 项目id
//  */
// export async function feeRelationDetail(params) {
//   const { data } = await Api.baseApi(
//     {
//       chargeObjectId: params.chargeObjectId,
//       chargeObjectType: params.chargeObjectType,
//       projectId: params.projectId,
//     },
//     'feeRelationDetail'
//   );
//   return data;
// }

// /**
//  * 关联保存
//  * @chargeObjectId 关联对象id
//  * @chargeObjectType 关联对象类型
//  * @projectId 项目id
//  * @productId 子类型id
//  */
// export async function relationAppend(params) {
//   const { data } = await Api.baseApi(params, 'relationAppend');
//   Message.success('关联成功');
//   return data;
// }

// /**
//  * 关联删除
//  * @id 关联对象id
//  */
// export async function relationDelete(id) {
//   const { data } = await Api.baseApi({ id }, 'relationDelete');
//   Message.success('删除成功');
//   return data;
// }
