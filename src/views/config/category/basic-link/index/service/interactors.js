import { Message } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

/**
 * 已经关联收费类型表格
 * @chargeObjectId 关联对象id
 * @chargeObjectType 关联对象类型
 * @projectId 项目id
 */
export async function isRelationProductTable(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(
        {
          chargeObjectId: params.chargeObjectId,
          chargeObjectType: params.chargeObjectType,
          projectId: useProject().projectId,
          customerId: params.customerId,
          customerType: params.customerType,
          masterOwnerId: params.masterOwnerId,
          relationType: params.relationType,
        },
        'isRelationProductTable'
      );
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * 子收费类别详情
 * @id 子类型id
 */
export async function feeProductDetail(params) {
  const { data } = await Api.baseApi(
    {
      chargeObjectId: params.chargeObjectId,
      chargeObjectType: params.chargeObjectType,
      productId: params.productId,
      projectId: useProject().projectId,
      customerId: params.customerId,
      customerType: params.customerType,
      masterOwnerId: params.masterOwnerId,
    },
    'feeProductDetail'
  );
  return data;
}

/**
 * 获取分表数据
 * @id 子类型id
 */
export async function getSubMeter(params) {
  const { data } = await Api.baseApi(
    {
      chargeObjectId: params.chargeObjectId,
      chargeObjectType: params.chargeObjectType,
      productId: params.productId,
      projectId: useProject().projectId,
      meterType: params.meterType,
    },
    'getSubMeter'
  );
  return data;
}

/**
 * 获取仪表数据
 * @id 子类型id
 */
export async function getMeterList(params) {
  const { data } = await Api.baseApi(
    {
      chargeObjectId: params.chargeObjectId,
      chargeObjectType: params.chargeObjectType,
      productId: params.productId,
      projectId: useProject().projectId,
      meterType: params.meterType,
      customerId: params.customerId,
      customerType: params.customerType,
    },
    'getMeterList'
  );
  return data;
}

/**
 * 关联
 * @chargeObjectId 关联对象id
 * @chargeObjectType 关联对象类型
 * @projectId 项目id
 * @productId 子类型id
 */
export async function relationAppend(params, configParams) {
  const { data } = await Api.baseApi(
    {
      ...params,
      projectId: useProject().projectId,
      type: 'single',
      isFromBatch: false, // 批量和单条关联区分标志
    },
    'relationAppend',
    configParams
  );
  Message.success('关联成功');
  return data;
}

/**
 * 关联删除
 * @id 关联对象id
 */
export async function relationDelete(params) {
  const { data } = await Api.baseApi(
    {
      ...params,
      projectId: useProject().projectId,
    },
    'relationDelete'
  );
  Message.success('删除成功');
  return data;
}

// 修改开始时间
export async function editStartTime(params) {
  console.log(params);
  const { chargeObjectId, chargeObjectType, projectId, startDTOList, customerId, customerType, masterOwnerId } = params;
  const { data } = await Api.baseApi(
    { chargeObjectId, chargeObjectType, projectId, startDTOList, customerId, customerType, masterOwnerId },
    'editStartTime'
  );
  Message.success('操作成功');
  return data;
}
