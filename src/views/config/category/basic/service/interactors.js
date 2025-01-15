import { Message, MessageBox } from 'element-ui';
import { formTranslators, childTableTranslators } from './translators';
import Api from './api';
import { getRouteStore } from '@/store';

/**
 * 子类型表格请求
 * @categoryId 上级类型ID
 * @categoryName 上级类型名称
 * @resolve 局部挂在父节点方法
 */
export async function getChildTable({ categoryId, categoryName, projectId, orderBuzCode }, resolve) {
  if (resolve) {
    const { data } = await Api.baseApi(
      {
        categoryId,
        orderBuzCode,
        pageNo: 1,
        pageSize: 1000,
        projectId,
        isIncludeDisabled: true,
        isFilterNoRule: false, // 这个地方不需要过滤没有配置计价方式的收费项
      },
      'feeProductList'
    );
    resolve(childTableTranslators(data, { categoryName, orderBuzCode }, resolve));
  } else {
    await getRouteStore().dispatch(`table/getTableData`);
  }
}

/**
 * 新增/修改子类型
 * @row 子类型行数据
 * @resolve 局部挂在父节点方法
 */
export async function saveChild(form) {
  if (form.isEdit) {
    const { data } = await Api.baseApi({ ...formTranslators({ ...form, id: form.productId }) }, 'editChild', {
      approveCode: 'UPDATE_PRODUCT',
    });
    if (form.fromPage === 'check') {
      await Api.baseApi({ recErrorId: form.recErrorId, productId: form.productId }, 'errorUpdateStatus');
    }
    Message.success(data?.msg || '修改成功');
  } else {
    await Api.baseApi({ ...formTranslators(form), isFromNormal: true }, 'addChild', { approveCode: 'ADD_PRODUCT' });
    Message.success('新增成功');
  }
  await getChildTable(form, form.resolve);
}

/**
 * 关联对象list
 */
export async function linkObjectList(params) {
  const { data } = await Api.baseApi(params, 'linkObject');
  return data;
}

/**
 * 保存关联
 */
export async function saveLinkObject(form) {
  await Api.baseApi(form, 'linkSave');
  Message.success('关联成功');
  await getChildTable(form, form.resolve);
}

/**
 * 子类型删除
 * @row 子类型行数据
 * @resolve 局部挂在父节点方法
 */
export async function deleteChildRow(row) {
  return MessageBox.confirm(`您确定是否删除该收费项？`, '信息提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    customClass: 'danger-msg',
    center: true,
    roundButton: true,
  })
    .then(async () => {
      await Api.baseApi(
        {
          id: row.id,
        },
        'deleteChildRow'
      );
      // if (row.resolve) {
      //   const childData = await getChildTable(row, row.resolve);
      //   row.resolve(childData);
      // }
      return Promise.resolve();
    })
    .catch((err) => {
      console.log(err);
      return Promise.reject(new Error('cancel delete'));
    });
}

/**
 * 价格历史记录列表
 */
export async function getPriceLog(params) {
  const { data } = await Api.baseApi(params, 'priceLog');
  return data;
}
