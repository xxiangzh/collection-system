/*
 * @Author: your name
 * @Date: 2021-12-01 10:56:49
 * @LastEditTime: 2023-01-17 17:09:03
 * @LastEditors: caihuijie
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\charge\refund\constant\searchFields.js
 */
export const FIELD_LIST = [
  {
    label: '楼栋单元',
    value: 'buildingIdList',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      multiple: true,
      'collapse-tags': true,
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
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
      placeholder: '请输入楼栋/房号/公区',
    },
  },
  // {
  //   label: '月结月份',
  //   value: 'closeMonth',
  //   type: 'date',
  //   hidden: true,
  //   el: {
  //     clearable: true,
  //     type: 'month',
  //     valueFormat: 'yyyy-MM',
  //   },
  // },
  {
    label: '退款方式',
    value: 'refundWayList',
    type: 'slot',
    slotName: 'form-refundWayList',
    hidden: true,
  },
  {
    label: '业务类型',
    value: 'businessTypeList',
    type: 'slot',
    slotName: 'form-businessTypeList',
    hidden: true,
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
    el: {
      clearable: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '客户状态',
  //   value: 'customerStatus',
  //   type: 'select',
  //   list: 'customerStatusList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '业主名称',
    value: 'ownerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '业主状态',
    value: 'ownerStatus',
    type: 'select',
    list: 'customerStatusList',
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
    label: '门牌号',
    value: 'streetNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '收费类别',
    value: 'categoryIdList',
    type: 'select',
    event: 'categoryIdList',
    list: 'categoryList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
  {
    label: '收费项',
    value: 'productIdList',
    type: 'select',
    list: 'productList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      'collapse-tags': true,
    },
  },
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

export const FIELD_LIST_CHECK = [
  {
    label: '业务单据号',
    value: 'no',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款类型',
    value: 'businessTypeText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '实收金额',
    value: 'collectAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    el: {
      type: 'textarea'
    },
  },
]
