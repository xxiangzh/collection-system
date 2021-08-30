/*
 * @Author: liying
 * @Description: 用于清洗从服务端或客户端接口返回的数据
 */

/**
 * 清洗子类型表单数据
 * @form 表单数据
 */
export function formTranslators(form) {
  const newForm = {
    ...form,
    ladderPrice: JSON.stringify(form.ladderPrice),
  };
  return newForm;
}

/**
 * 清洗子类型表格数据
 * @data 表格数据
 * @categoryName 上级类型名称
 * @resolve 局部挂在父节点方法
 */
export function childTableTranslators(data, { categoryName, resolve }) {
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
