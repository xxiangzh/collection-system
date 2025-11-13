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
  delete newForm.projectName;
  if (!newForm.isLadderPrice) {
    delete newForm.ladderPrice;
    delete newForm.ladderPriceNum;
  } else {
    delete newForm.price;
  }
  newForm.taxRate = newForm.taxRate || 0;
  newForm.smallTaxRate = newForm.smallTaxRate || 0;
  return newForm;
}

/**
 * 清洗子类型表格数据
 * @data 表格数据
 * @parentData 上级数据
 * @resolve 局部挂在父节点方法
 */
export function childTableTranslators(data, parentData, resolve) {
  return data?.map((i) => ({
    ...i,
    ladderPrice: i.ladderPrice ? JSON.parse(i.ladderPrice) : [],
    ladderPriceNum: i.ladderPrice
      ? JSON.parse(i.ladderPrice)
        .map((j) => j.price)
        .join(',')
      : '',
    resolve,
    ...parentData,
  }));
}

/**
 * 清洗收费计算方式数据
 * @data 收费计算方式数据
 * 能耗类走表用量计算和按分摊方案计算
 * 非能耗类显示其他
 */
export function feesRulesListTranslators(data, isEnergy) {
  const Obj = {};
  Object.keys(data).forEach((i) => {
    if (data[i].isEnergy === isEnergy) {
      Obj[i] = data[i];
      Obj[i].label = `${data[i].label} = ${data[i].formula}`;
    }
  });
  return Obj;
}
