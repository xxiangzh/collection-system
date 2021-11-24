import { Message } from 'element-ui';
// import { formTranslators, childTableTranslators } from './translators';
// import { getRandomCode } from '@/api/common';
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
    ladderPrice: i.ladderPrice ? JSON.parse(i.ladderPrice) : [],
    ladderPriceNum: i.ladderPrice
      ? JSON.parse(i.ladderPrice)
          .map((j) => j.price)
          .join(',')
      : '',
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
export async function getChildTable({ categoryId, categoryName }, resolve) {
  const { data } = await Api.baseApi(
    {
      categoryId,
    },
    'childrenList'
  );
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
    await Api.baseApi(params, 'saveProduct');
    Message.success('新增成功');
  }
  await getChildTable(params, params.resolve);
  // this.$forceUpdate();
}
