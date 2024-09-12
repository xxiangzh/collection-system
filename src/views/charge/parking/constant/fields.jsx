import Vue from 'vue';
import { isValidPlateNo, isValidPhone } from '@/utils/validate';

export const RULES = {
  plateNo: [
    { required: true, message: '请输入车牌号', trigger: 'blur' },
    { validator: isValidPlateNo, trigger: 'blur' },
  ],
  // customerMobile: [
  //   { required: true, message: '请输入客户手机号', trigger: 'blur' },
  //   { pattern: isValidPhone.pattern, message: '请输入正确的手机号码', trigger: 'blur' },
  // ],
};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元房间号',
    value: 'fullName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '车场',
    value: 'chargeObjectId',
    type: 'select',
    list: 'parkSpace',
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
    label: '车牌号',
    value: 'plateNo',
    type: 'textarea',
    required: true,
    event: 'plateNo',
  },
  // {
  //   label: '收费项',
  //   value: 'productId',
  //   type: 'select',
  //   list: 'parkProduct',
  //   required: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '业务类型',
    value: 'businessType',
    type: 'select',
    list: 'businessTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
  },
  {
    label: '缴费金额',
    value: 'amount',
    type: 'inputNumber',
    required: true,
    el: {
      clearable: true,
      precision: 2,
      controls: false,
      placeholder: '请输入缴费金额',
      min: 0,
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
    label: '客户身份',
    value: 'customerType',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户手机号',
    value: 'customerMobile',
    type: 'input',
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    el: {
      clearable: true,
      type: 'textarea',
      placeholder: Vue.$receiptDes.summary,
      rows: 2,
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
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];

export const FIELD_LIST_MONTH = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元房间号',
    value: 'fullName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '车牌号码',
    value: 'plateNo',
    type: 'textarea',
    required: true,
    event: 'plateNo',
  },
  {
    label: '每月金额',
    value: 'cardCost',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '到期时间',
    value: 'cycleEndTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '缴费月数',
    value: 'quantity',
    type: 'select',
    list: 'payMonthNum',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    event: 'quantity',
  },
  {
    label: '业务类型',
    value: 'businessType',
    type: 'select',
    list: 'businessTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
    },
  },
  {
    label: '缴费金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '续费周期',
    value: 'renewalPeriod',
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
    label: '客户身份',
    value: 'customerType',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户手机号',
    value: 'customerMobile',
    type: 'input',
  },
  // {
  //   label: '',
  //   value: 'des',
  //   type: 'slot',
  // },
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
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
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
    label: '业务单据号',
    value: 'no',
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
    label: '手机号',
    value: 'customerMobile',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '实收金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款金额',
    value: 'refundAmount',
    type: 'inputNumber',
    el: {
      clearable: true,
      precision: 2,
      controls: false,
      placeholder: '请输入退款金额',
      disabled: false,
    },
  },
  {
    label: '退款方式',
    value: 'refundType',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '操作人',
    value: 'operator',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款状态',
    value: 'refundStatus',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '退款时间',
    value: 'operatorTime',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  // {
  //   label: '月结月份',
  //   value: 'closeMonth',
  //   type: 'input',
  //   el: {
  //     disabled: true,
  //   },
  // },
  {
    label: '退款方式',
    value: 'refundWay',
    type: 'select',
    list: 'refundWayList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    el: {
      disabled: true,
      type: 'textarea',
      rows: 1,
      placeholder: Vue.$receiptDes.remark,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns dialog-form-save-cancel',
  },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];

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
