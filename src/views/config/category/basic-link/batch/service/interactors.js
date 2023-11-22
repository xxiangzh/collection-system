import { Message, Loading, MessageBox } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import ApiCommon from '@/api/select';
import Api from './api';

/**
 * 关联对象 房屋/楼栋/车位数据请求
 */
export async function getTableList(type, params, routeType) {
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
          res = await Api.baseApi(Query, params.isCancel ? 'roomCancelTable' : 'roomTable');
          break;
        case 'publicArea':
          res = await Api.baseApi(
            { ...Query, chargeObjectType: 'PUBLICAREA' },
            params.isCancel ? 'roomCancelTable' : 'roomTable'
          );
          break;
        default:
          res =
            routeType === 'config-basic-link-batch'
              ? await Api.baseApi({ ...Query, chargeObjectType: 'EXCLUSIVELOT' }, 'roomTable')
              : routeType === 'config-basic-link-cancel'
              ? await Api.baseApi(Query, 'parkIotTableCancel')
              : res;
          break;
      }
      resolve(res.data);
    } catch (error) {
      reject(error);
    }
  });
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
      item.id = item.productId ? item.productId : `${item.id}-categoryId`;
      if (item.products) {
        item.products = item.products.filter((i) => ![2, 3].includes(i.feeRuleId));
        item.disabled = !item.products.length;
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
export async function relation(isCancel, params, pageType) {
  if (!params.buildingIds.length && !params.chargeObjects.length) {
    switch (pageType) {
      case 'building':
        Message.error('请选择楼栋单元号!');
        break;
      case 'room':
        Message.error('请选择房间号!');
        break;
      case 'publicArea':
        Message.error('请选择公区!');
        break;
      default:
        Message.error('请选择车位号!');
        break;
    }
    throw new Error('不能为空');
  }
  if (!isCancel && !params.productIds.length) {
    Message.error('请选择收费项');
    throw new Error('不能为空');
  }
  return new Promise(async (resolve, reject) => {
    MessageBox.confirm(`是否确认${isCancel ? '取消关联?' : '关联?'}`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      customClass: 'danger-msg',
      center: true,
    })
      .then(async () => {
        const loading = Loading.service({ fullscreen: true });
        try {
          await Api.baseApi(
            {
              ...params,
              productIds: params.productIds.filter((i) => !i.includes('categoryId')),
              productList: params.productList,
              projectId: useProject().projectId,
            },
            isCancel ? 'cancelRelation' : 'relation'
          );
          Message.success(isCancel ? '批量取消关联成功' : '批量关联成功');
          loading.close();
          resolve(true);
        } catch (error) {
          loading.close();
          reject(error);
        }
      })
      .catch((error) => {
        reject(error);
      });
  });
}
