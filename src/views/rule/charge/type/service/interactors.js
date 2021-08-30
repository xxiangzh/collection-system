import { Message, MessageBox } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import { formTranslators, childTableTranslators } from './translators';
import Api from './api';

/**
 * 子类型表格请求
 * @categoryId 上级类型ID
 * @categoryName 上级类型名称
 * @resolve 局部挂在父节点方法
 */
export async function getChildTable({ categoryId, categoryName }, resolve) {
  const { data } = await Api.baseApi(
    {
      categoryId,
      pageNo: 1,
      pageSize: 1000,
      projectId: useProject().projectId,
    },
    'feeProductList'
  );
  // return childTableTranslators(data, { categoryName, resolve });
  if (resolve) {
    resolve(childTableTranslators(data, { categoryName, resolve }));
  }
}

/**
 * 新增/修改子类型
 * @row 子类型行数据
 * @resolve 局部挂在父节点方法
 */
export async function saveChild(form) {
  if (form.isEdit) {
    await Api.baseApi({ ...formTranslators(form) }, 'editChild');
    Message.success('修改成功');
  } else {
    await Api.baseApi(formTranslators(form), 'addChild');
    Message.success('新增成功');
  }
  await getChildTable(form, form.resolve);
}

/**
 * 关联对象list
 */
export async function linkObjectList(params) {
  console.log(params);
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
  MessageBox.confirm(`请确认是否删除？`, '提示', {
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
      if (row.resolve) {
        const childData = await getChildTable(row, row.resolve);
        row.resolve(childData);
      }
    })
    .catch((err) => {
      console.log(err);
    });
}
