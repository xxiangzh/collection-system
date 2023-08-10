import { Precision } from '@/enums/commonEnum';

export const RULES = {};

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
    label: '计费对象类型',
    value: 'objType',
    event: 'objType',
    type: 'select',
    list: 'objTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    event: 'buildingId',
    show: true,
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '房间号',
    value: 'spaceId',
    type: 'select',
    list: 'spaceList',
    event: 'spaceId',
    show: true,
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerId',
    type: 'select',
    list: 'customerList',
    event: 'customerId',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '收费项',
    value: 'productId',
    type: 'select',
    event: 'productId',
    list: 'feeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      disabled: true,
      filterable: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableMonth',
    type: 'date',
    event: 'receivableMonth',
    required: true,
    el: {
      type: 'month',
      'value-format': 'yyyy-MM',
      clearable: false,
      disabled: true,
      // 'picker-options': {
      //   disabledDate: (time) => new Date(time).getMonth() !== new Date().getMonth() && new Date(time).getMonth() !== new Date().getMonth() + 1
      // },
    },
  },
  {
    label: '上期读数',
    value: 'priorPeriodReading',
    type: 'inputNumber',
    event: 'priorPeriodReading',
    required: true,
    show: false,
    el: {
      precision: Precision.Reading,
      min: 0,
      controls: false,
      placeholder: '请输入上期读数',
      // disabled: true,
    },
  },
  {
    label: '本期读数',
    value: 'currentPeriodReading',
    type: 'inputNumber',
    event: 'currentPeriodReading',
    required: true,
    show: false,
    el: {
      precision: Precision.Reading,
      min: 0,
      controls: false,
      placeholder: '请输入本期读数',
    },
  },
  {
    label: '仪表',
    value: 'meterList',
    type: 'slot',
    required: true,
    show: false,
  },
];
