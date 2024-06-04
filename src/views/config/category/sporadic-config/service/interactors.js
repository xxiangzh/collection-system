import { Message, MessageBox } from 'element-ui';
import Api from './api';

/**
 * 清洗子类型表格数据
 * @data 表格数据
 * @categoryName 上级类型名称
 * @resolve 局部挂在父节点方法
 */
function childTableTranslators(data, { categoryName, resolve }) {
  return data.map((i) => ({
    ...i,
    resolve,
    categoryName,
  }));
}

/**
 * 子类型表格请求
 * @categoryId 上级类型ID
 * @categoryName 上级类型名称
 * @resolve 局部挂在父节点方法
 */
export async function getChildTable({ categoryId, categoryName }, resolve, noWarning) {
  const { data } = await Api.baseApi(
    {
      categoryId,
      isIncludeDisabled: true,
    },
    'childrenList'
  );
  if (!noWarning && data?.length === 0) {
    Message.warning('该收费类别暂无收费项！');
  }
  if (resolve) {
    resolve(childTableTranslators(data, { categoryName, resolve }));
  }
}

/**
 * 新增/修改子类型
 * @row 子类型行数据
 * @resolve 局部挂在父节点方法
 */
export async function saveChild(params) {
  if (params.isEdit) {
    await Api.baseApi({ ...params }, 'updateProduct');
    Message.success('修改成功');
  } else {
    await Api.baseApi({ ...params, isFromNormal: false }, 'saveProduct');
    Message.success('新增成功');
  }
  await getChildTable(params, params.resolve);
}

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
      if (row.resolve) {
        await getChildTable(row, row.resolve, true);
      }
      return Promise.resolve();
    })
    .catch((err) => {
      console.log(err);
      return Promise.reject(new Error('cancel delete'));
    });
}
