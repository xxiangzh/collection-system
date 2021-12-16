/*
 * @Author: your name
 * @Date: 2021-12-01 10:56:49
 * @LastEditTime: 2021-12-13 18:04:27
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\refund\constant\searchFields.js
 */
export const FIELD_LIST = [
  {
    label: '收款时间',
    value: 'collectionTime',
    type: 'date',
    event: 'collectionTime',
    el: {
      style: { width: '400px' },
      type: 'daterange',
      rangeSeparator: '至',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
    },
  },
  {
    label: '月结月份',
    value: 'shareRuleType',
    type: 'date',
    list: 'shareTypeList',
    hidden: true,
    el: {
      clearable: true,
      type: 'month',
    },
  },
  {
    label: '退款状态',
    value: 'shareRuleWay',
    type: 'select',
    list: 'shareWayList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '关键字',
    value: 'meterNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
