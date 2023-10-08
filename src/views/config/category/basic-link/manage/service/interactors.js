import { Message, Loading } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

/**
 * 关联对象 房屋/楼栋/车位数据请求
 */
export async function getTableList(type, params) {
  return new Promise(async (resolve, reject) => {
    try {
      let res = {};
      const Query = {
        ...params,
        projectId: useProject().projectId,
      };
      switch (type) {
        case 'building':
          res = await Api.baseApi(Query, 'buildingTable');
          break;
        case 'room':
          res = await Api.baseApi(Query, 'roomTable');
          break;
        case 'publicArea':
          res = await Api.baseApi({ ...Query, chargeObjectType: 'PUBLICAREA' }, 'roomTable');
          break;
        default:
          res = await Api.baseApi({ ...Query, chargeObjectType: 'EXCLUSIVELOT' }, 'roomTable');
          break;
      }
      resolve(res.data);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * 已经关联 项目类别列表
 */
export async function isRelationProductList(params) {
  const { data } = await Api.baseApi(
    {
      ...params,
      productIdList: params.productIdList.filter((i) => !i.includes('categoryId')),
      projectId: useProject().projectId,
    },
    'isRelationProductList'
  );
  return data;
}

/**
 * 批量管理接口
 */
export async function batchManage(params, isBatch) {
  if (!params.productRelationIdList.length) {
    Message.error('请选择要管理的收费项!');
    throw new Error('要管理的收费项不能为空');
  }
  return new Promise(async (resolve, reject) => {
    const loading = Loading.service({ fullscreen: true });
    try {
      await Api.baseApi(params, 'batchManage');
      Message.success(`${isBatch ? '批量' : ''}处理成功`);
      loading.close();
      resolve(true);
    } catch (error) {
      loading.close();
      reject(error);
    }
  });
}
