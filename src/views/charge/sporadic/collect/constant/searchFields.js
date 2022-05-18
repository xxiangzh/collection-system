/*
 * @Author: your name
 * @Date: 2021-12-16 17:42:15
 * @LastEditTime: 2022-01-04 14:10:42
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\sporadic\collect\constant\searchFields.js
 */
export const FIELD_LIST = [
  {
    label: '收款时间',
    value: 'chargeTime',
    type: 'date',
    hidden: true,
    event: 'chargeTime',
    el: {
      clearable: true,
      style: { width: '400px' },
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
      rangeSeparator: '至',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
    },
  },
  {
    label: '支付方式',
    value: 'payChannel',
    type: 'select',
    list: 'payingChannelList',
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
    label: '月结月份',
    value: 'closeMonth',
    type: 'date',
    hidden: true,
    el: {
      clearable: true,
      type: 'month',
      valueFormat: 'yyyy-MM',
    },
  },
  {
    label: '审核状态',
    value: 'checkStatus',
    type: 'select',
    list: 'approveList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
];
export const FIELD_DIALOG_LIST = [
  {
    label: '客户名称',
    value: 'customerName',
    type: 'slot',
    // required: true,
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '计价方案',
    value: 'details',
    type: 'slot',
    // required: true,
  },
  {
    label: '收款金额',
    value: 'chargeAmount',
    type: 'inputNumber',
    el: {
      disabled: true,
      precision: 2,
      controls: false,
    },
  },
  {
    label: '收款方式',
    value: 'payChannel',
    type: 'slot',
    required: true,
  },
];
