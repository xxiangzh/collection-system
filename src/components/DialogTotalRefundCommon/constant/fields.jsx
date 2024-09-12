import Vue from 'vue';

export const FIELD_LIST_TOTAL_REFUND = [
  {
    label: '计费对象',
    value: 'spaceId',
    type: 'select',
    event: 'spaceId',
    list: 'spaceList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
      remote: true,
      loading: false,
    },
  },
  {
    label: '客户名称',
    value: 'customerId',
    type: 'select',
    event: 'customerId',
    list: 'customerList',
    required: true,
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '付款方式',
    value: 'refundWay',
    type: 'select',
    list: 'refundWayList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '实退金额',
    value: 'actualRefundAmount',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
  {
    label: '单据号码',
    value: 'unknown1',
    type: 'input',
    el: {
      disabled: true,
      placeholder: '-',
    },
  },
  {
    label: '手机号',
    value: 'customerMobile',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '收据摘要',
    value: 'receiptRemark',
    type: 'input',
    el: {
      clearable: true,
      placeholder: Vue.$receiptDes.remark,
      type: 'textarea',
    },
  },
  {
    type: 'slot',
    value: 'line1',
    className: 'one-line',
  },
  {
    label: '退款类型',
    value: 'refundType',
    type: 'select',
    list: 'refundTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: false,
    },
  },
  {
    label: '退款金额',
    value: 'refundAmount',
    type: 'input',
    required: true,
    el: {
      disabled: true,
    },
  },
];
