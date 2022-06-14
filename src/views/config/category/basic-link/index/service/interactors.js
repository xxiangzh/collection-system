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
    },
    'feeProductDetail'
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
export async function relationAppend(params) {
  const { data } = await Api.baseApi(
    {
      ...params,
      projectId: useProject().projectId,
      type: 'single',
    },
    'relationAppend'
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

/**
 * 查询房屋分表信息
 * @houseId 子类型id
 * @houseType 房屋类型。规划房屋：PLANHOUSE，经营房屋：MANAGEHOUSE
 * @projectId 物业项目ID
 * @meterType 仪表类型。水表：METTP01，电表：METTP02
 */
export async function subMeterList(params) {
  const { data } = await Api.coreApi(params, 'subMeterList');
  return data;
}

/**
 * 获取分表类型
 * @categoryId 类别id
 */
export async function getMeterType(params) {
  const { data } = await Api.baseApi(params, 'getMeterType');
  return data;
}
