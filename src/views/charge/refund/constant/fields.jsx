/*
 * @Author: your name
 * @Date: 2021-12-01 10:56:49
 * @LastEditTime: 2021-12-31 15:32:18
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\refund\constant\searchFields.js
 */
export const FIELD_LIST = [
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      clearable: true,
      placeholder: '请输入计费对象',
    },
  },
  {
    label: '退款时间',
    value: 'collectionTime',
    type: 'date',
    event: 'collectionTime',
    el: {
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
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
  // {
  //   label: '确认状态',
  //   value: 'checkStatus',
  //   type: 'select',
  //   list: 'approveList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
];

export const FIELD_LIST_REFUND = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收款单据号',
    value: 'chargeSerialNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收费项',
    value: 'productNames',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款金额',
    value: 'amounts',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款方式',
    value: 'refundWay',
    type: 'select',
    list: 'refundWayList',
    show: true,
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '退款方式',
    value: 'refundWayText',
    type: 'input',
    show: false,
    el: {
      disabled: true,
    },
  },
];