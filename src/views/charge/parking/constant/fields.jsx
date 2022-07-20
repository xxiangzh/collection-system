import { isValidPlateNo, isValidPhone } from '@/utils/validate';

export const RULES = {
  plateNo: [
    { required: true, message: '请输入车牌号', trigger: 'blur' },
    { validator: isValidPlateNo, trigger: 'blur' },
  ],
  customerMobile: [
    { required: true, message: '请输入客户手机号', trigger: 'blur' },
    { pattern: isValidPhone.pattern, message: '请输入正确的手机号码', trigger: 'blur' },
  ],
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
    type: 'input',
    required: true,
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    list: 'parkProduct',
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
    required: true,
  },
  {
    label: '客户手机号',
    value: 'customerMobile',
    type: 'input',
    required: true,
  },
  {
    label: '摘要',
    value: 'remark',
    type: 'input',
    el: {
      clearable: true,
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
    required: true,
  },
  {
    label: '客户手机号',
    value: 'customerMobile',
    type: 'input',
    required: true,
  },
  {
    label: '',
    value: 'des',
    type: 'slot',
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
