import { Message, Loading } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import ApiCommon from '@/api/select';
import Api from './api';

/**
 * 关联对象 房屋/楼栋/车位数据请求
 */
export async function getTableList(type, params) {
  let res = {};
  const Query = {
    ...params,
    projectId: useProject().projectId,
  };
  switch (type) {
    case 'building':
      res = await Api.coreApi(Query, 'buildingTable');
      break;
    case 'room':
      res = await Api.baseApi(Query, 'roomTable');
      break;
    default:
      res = await Api.coreApi(Query, 'parkIotTable');
      break;
  }
  return res.data;
}

/**
 * 项目类别tree
 */
export async function feeCategoriesProducts() {
  const { data } = await ApiCommon.feeCategoriesProducts({
    // name: params.name,
    projectId: useProject().projectId,
  });
  function translators(arr) {
    return arr.map(function (item) {
      item.name = item.categoryName ? item.categoryName : item.productName;
      item.id = item.categoryId ? `${item.categoryId}-categoryId` : item.productId;
      if (item.products) {
        translators(item.products);
      }
      return item;
    });
  }
  translators(data);
  return data;
}

/**
 * 项目类别列表
 */
export async function productDetailList(productIds) {
  const { data } = await Api.baseApi(
    {
      productIds: productIds.filter((i) => !i.includes('categoryId')),
      projectId: useProject().projectId,
    },
    'productDetailList'
  );
  return data;
}

/**
 * 已经关联 项目类别列表
 */
export async function isRelationProductList(params) {
  const { data } = await Api.baseApi(
    {
      ...params,
      productIds: params.productIds.filter((i) => !i.includes('categoryId')),
      projectId: useProject().projectId,
    },
    'isRelationProductList'
  );
  return data;
}

/**
 * 批量关联/取消关联接口
 */
export async function relation(isCancel, params) {
  if (!params.buildingIds.length && !params.chargeObjects.length) {
    Message.error('请选择关联对象');
    throw new Error('不能为空');
  }
  if (!params.productIds.length) {
    Message.error('请选择收费类别');
    throw new Error('不能为空');
  }
  const loading = Loading.service({ fullscreen: true });
  try {
    await Api.baseApi(
      {
        ...params,
        productIds: params.productIds.filter((i) => !i.includes('categoryId')),
        projectId: useProject().projectId,
      },
      isCancel ? 'cancelRelation' : 'relation'
    );
    Message.success(isCancel ? '批量取消关联成功' : '批量关联成功');
    loading.close();
  } catch (error) {
    loading.close();
    throw new Error(error);
  }
}
